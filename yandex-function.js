// Функция Яндекс Облака (Node.js 18): принимает заявки с сайта и отправляет их вашему Telegram-боту.
// Токен и chat_id хранятся в переменных окружения функции BOT_TOKEN и CHAT_ID, а не в коде.
const H={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Content-Type','Access-Control-Allow-Methods':'POST,OPTIONS'};
module.exports.handler=async(event)=>{
 if(event.httpMethod==='OPTIONS')return{statusCode:204,headers:H,body:''};
 let b=event.body||'{}';if(event.isBase64Encoded)b=Buffer.from(b,'base64').toString('utf8');
 const {message}=JSON.parse(b);
 const r=await fetch(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:process.env.CHAT_ID,text:String(message).slice(0,3500)})});
 return{statusCode:r.ok?200:502,headers:H,body:r.ok?'ok':'error'};};
