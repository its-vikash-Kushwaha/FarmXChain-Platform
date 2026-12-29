# Deployment configuration

The app requires a React static host, a Java 17 server, persistent MySQL storage,
and persistent storage for the backend's uploads directory.

## Frontend

Set `REACT_APP_API_BASE_URL` to the backend's HTTPS URL including `/api/v1`
before running `npm ci` and `npm run build` in `frontend`.
Publish `frontend/build` and configure the host to serve `index.html` for
client-side routes. Environment changes require rebuilding the frontend.

## Backend

Build from `FarmXChain` using `./mvnw package`, then run the generated JAR.
Set these environment variables through the hosting provider:

- `SPRING_DATASOURCE_URL`: MySQL JDBC URL
- `SPRING_DATASOURCE_USERNAME`: database user
- `SPRING_DATASOURCE_PASSWORD`: database password
- `JWT_SECRET`: a new random signing secret (at least 32 bytes)
- `APP_CORS_ALLOWED_ORIGINS`: comma-separated frontend origins, without paths
- `SERVER_PORT`: the port required by the host (defaults to 8080)

Do not use the development credentials committed in `application.properties`.
Keep the database private and use HTTPS for public endpoints.

## Blockchain

The existing app falls back to simulation when the blockchain node is unavailable.
Real on-chain operation requires `BLOCKCHAIN_NODE_URL`, `BLOCKCHAIN_PRIVATE_KEY`,
and `BLOCKCHAIN_CONTRACT_ADDRESS` for an existing deployed contract.
Store the private key as a hosting secret. Do not commit it.

## Verification before declaring deployment complete

Check frontend loading and direct navigation to client routes, API connectivity,
registration/login, database persistence, upload persistence, and the actual
blockchain connection mode. A successful frontend build alone does not verify
the backend or full deployment.
