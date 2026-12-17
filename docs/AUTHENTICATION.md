# Authentication boundaries

A matching local password is upgraded only after successful verification. Web Crypto derives a 256-bit verifier using a 16-byte random salt, 600,000 PBKDF2 iterations and SHA-256. Failed attempts leave the original record in place. The legacy OAuth placeholder cannot authorize password login. Guest and Remember Me change the storage lifetime. Neither proves identity to the server. GitHub and password reset remain simulated. The [Firebase setup](ARCHITECTURE.md#demo-authentication) has not been verified.
