import{generateKeyPairSync}from'node:crypto';
import{writeFileSync,mkdirSync}from'node:fs';
const{publicKey,privateKey}=generateKeyPairSync('ec',{namedCurve:'P-256'});
mkdirSync('signing',{recursive:true});
writeFileSync('signing/ota-pub.json',JSON.stringify(publicKey.export({format:'jwk'})));
console.log('1) signing/ota-pub.json bana diya gaya: ise repo mein commit karein.');
console.log('2) Neeche wali private key ko GitHub Settings > Secrets > Actions mein OTA_PRIVATE_KEY naam se save karein. Kisi ko na dikhayein.\n');
console.log(privateKey.export({type:'pkcs8',format:'pem'}));
