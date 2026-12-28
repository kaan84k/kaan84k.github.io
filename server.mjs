// Optional HTTP origin for deployments with Node.js support.
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { extname } from 'node:path';

const origin = new URL(process.env.PUBLIC_ORIGIN || 'http://localhost:8080').origin;
const read = path => readFileSync(new URL('.' + path, import.meta.url));
const pages = new Map([['/index.html','/portfolio.md'], ['/lab/index.html','/lab/lab.md']]);
const files = new Set([...pages.keys(), ...pages.values(), '/legal.html', '/case-studies.html', '/Kalana-Hewapathirana-CV.pdf', '/robots.txt',
  '/llms.txt', '/sitemap.xml', '/favicon.svg', '/site.js', '/script.js', '/agents.js',
  '/styles.css', '/studies.css', '/lab/favicon.svg', '/lab/lab.css']);
const types = { '.pdf':'application/pdf', '.html':'text/html', '.md':'text/markdown', '.txt':'text/plain',
  '.css':'text/css', '.js':'text/javascript', '.xml':'application/xml',
  '.svg':'image/svg+xml', '.webp':'image/webp', '.png':'image/png', '.jpg':'image/jpeg', '.woff2':'font/woff2' };

const serverInfo = { name: 'kalana-portfolio', version: '1.0.0' };
const capabilities = { tools: {} };
const tools = [...pages.values()].map((path, i) => ({
  name: i ? 'read_lab' : 'read_portfolio',
  description: i ? 'Read Learnova AI Lab demos and sources' : 'Read Kalana’s projects and contact links',
  inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  annotations: { readOnlyHint: true }
}));

async function mcp(req, send, json) {
  if (req.headers.origin && req.headers.origin !== origin) return send(403);
  if (req.method !== 'POST') return send(405);
  if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) return send(415);
  let body = '';
  for await (const chunk of req.setEncoding('utf8')) {
    body += chunk;
    if (body.length > 16384) return send(413);
  }
  let message;
  try { message = JSON.parse(body); }
  catch { return json({jsonrpc:'2.0', id:null, error:{code:-32700,message:'Parse error'}},400); }
  if (message?.jsonrpc !== '2.0' || typeof message.method !== 'string')
    return json({jsonrpc:'2.0',id:null,error:{code:-32600,message:'Invalid request'}},400);
  const { id, method, params } = message;
  if (id === undefined) return send(202);
  const reply = {jsonrpc:'2.0',id};
  if (method === 'initialize') reply.result = {protocolVersion:'2025-11-25', capabilities, serverInfo};
  else if (method === 'ping') reply.result = {};
  else if (method === 'tools/list') reply.result = {tools};
  else if (method === 'tools/call') {
    const index = tools.findIndex(tool => tool.name === params?.name);
    if (index < 0 || Object.keys(params.arguments ?? {}).length)
      reply.error = {code:-32602,message:'Unknown tool or invalid arguments'};
    else reply.result = {content:[{type:'text',text:read([...pages.values()][index]).toString()}]};
  } else reply.error = {code:-32601,message:'Method not found'};
  return json(reply);
}

createServer(async (req,res) => {
  const send = (status, data = '', type = 'text/plain') => {
    res.writeHead(status, {'Content-Type':type + (type.startsWith('text/') ? '; charset=utf-8' : '')});
    res.end(data);
  };
  const json = (value,status=200) => send(status,JSON.stringify(value),'application/json');
  try {
    let path = req.url.split('?')[0];
    if (path === '/mcp') return await mcp(req,send,json);
    if (!['GET','HEAD'].includes(req.method)) return send(405);
    if (path === '/.well-known/mcp/server-card.json')
      return json({serverInfo, capabilities, tools, transport:{type:'streamable-http',url:origin+'/mcp'}});
    if (path === '/lab') { res.setHeader('Location','/lab/'); return send(308); }
    if (path.endsWith('/')) path += 'index.html';
    if (!files.has(path) && !/^\/assets\/[\w/-]+\.(webp|svg|woff2|jpg|png|txt)$/.test(path))
      return send(404,'Not found');
    if (pages.has(path)) {
      const md = pages.get(path);
      res.setHeader('Vary','Accept');
      res.setHeader('Link','<'+md+'>; rel="alternate"; type="text/markdown", </llms.txt>; rel="help", </sitemap.xml>; rel="sitemap", </.well-known/mcp/server-card.json>; rel="service-desc"');
      const preferences = (req.headers.accept || '').toLowerCase().split(',');
      const quality = type => {
        const entry = preferences.find(value => value.split(';')[0].trim() === type);
        return entry ? Number(entry.match(/;\s*q=([\d.]+)/)?.[1] ?? 1) : 0;
      };
      if (quality('text/markdown') > quality('text/html')) path = md;
    }
    send(200,read(path),types[extname(path)]);
  } catch (err) { send(err.code === 'ENOENT' ? 404 : 500); }
}).listen(Number(process.env.PORT || 8080),process.env.HOST || '127.0.0.1');
