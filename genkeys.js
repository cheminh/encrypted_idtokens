const jose = require("jose");
const base64url = require("base64url");
const fs = require("fs");

const {
	JWE, // JSON Web Encryption (JWE)
	JWK, // JSON Web Key (JWK)
	JWKS, // JSON Web Key Set (JWKS)
	JWS, // JSON Web Signature (JWS)
	JWT, // JSON Web Token (JWT)
	errors, // errors utilized by jose
} = jose;

let jwk = jose.JWK.generateSync("RSA", 2048, {
	alg: "RSA-OAEP-256",
	key_ops: ["encrypt", "decrypt"],
	use: "enc",
});

//let pub = jwk.toPEM(); //PEM format
let pub = JSON.stringify(jwk);// CIAM wants it in JSON format
let pvt = jwk.toPEM(true);

// const publicKeyName = "ciam-cert-key-nonprod-public.pem";
// const privateKeyName = "ciam-cert-key-nonprod-private.pem";

// const publicKeyName = "tripx-ciam-cert-key-dev-public.pem";
// const privateKeyName = "tripx-ciam-cert-key-dev-private.pem";

const publicKeyName = "tripx-ciam-cert-key-uat-public.pem";
const privateKeyName = "tripx-ciam-cert-key-uat-private.pem";

// const publicKeyName = "tripx-ciam-cert-key-prod-public.pem";
// const privateKeyName = "tripx-ciam-cert-key-prod-private.pem";




console.log(`public (saved in ./${publicKeyName}):\n${pub}`);
console.log(`private (saved in ./${privateKeyName}):\n${pvt}`);

fs.writeFileSync(`./generatedKeys/${publicKeyName}`, pub);
fs.writeFileSync(`./generatedKeys/${privateKeyName}`, pvt);
