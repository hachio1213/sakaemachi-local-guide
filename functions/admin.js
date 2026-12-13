import {onRequestPost as handleAdmin} from './api/owner.js';
export const onRequestPost=handleAdmin;
// The page itself contains no private data. Its POST handler verifies Access JWTs.
export async function onRequestGet({request,env}){
 const page=await env.ASSETS.fetch(new URL('/',request.url));
 const headers=new Headers(page.headers);headers.set('Cache-Control','no-store');
 return new Response(page.body,{status:page.status,headers});
}
