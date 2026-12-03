import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';

const hash=source=>"'sha256-"+createHash('sha256').update(source).digest('base64')+"'";
export function createSecurityHeaders(html,{production=false}={}){
 html=html.replace(/\r\n?/g,'\n'); // HTML parsing normalizes line endings before CSP hashing.
 // Hash existing inline boot code and its reload handler; no permissive inline scripts or eval.
 const inline=[...html.matchAll(/<script\b(?![^>]*\bsrc\s*=)[^>]*>([\s\S]*?)<\/script>/gi)].map(match=>hash(match[1]));
 const handlers=[...html.matchAll(/\bonclick="([^"]*)"/gi)].map(match=>hash(match[1]));
 const csp=[
  "default-src 'self'",
  "script-src 'self' 'unsafe-hashes' "+[...new Set([...inline,...handlers])].join(' '),
  "img-src 'self' data:",
  "connect-src 'self' https://api.deepseek.com https://world.openfoodfacts.org",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "worker-src 'self' blob:",
  "object-src 'none'","base-uri 'self'","form-action 'self'","frame-ancestors 'none'"
 ].join('; ');
 return {'Content-Security-Policy':csp,'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','X-Frame-Options':'DENY',...(production?{'Strict-Transport-Security':'max-age=31536000; includeSubDomains'}:{})};
}
export function loadSecurityHeaders(root,env=process.env){
 return createSecurityHeaders(readFileSync(join(root,'index.html'),'utf8'),{production:env.NODE_ENV==='production'});
}
