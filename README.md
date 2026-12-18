<p align="center"><img src="docs/site/logo.svg" alt="Java HTTPS / Truststores logo" width="88"></p>

<p align="center">🌐 <strong><a href="https://brianlukonsolo.github.io/Microservice-With-Truststore-and-Keystore-HTTPS/">Open the project page →</a></strong></p>

<p align="center">🎬 <img src="docs/site/preview.gif" alt="Java HTTPS / Truststores: browser explorer preview, not a running backend" width="760"></p>

## 🌐 Project page

The [project page](https://brianlukonsolo.github.io/Microservice-With-Truststore-and-Keystore-HTTPS/) explains the implementation and includes a browser-only explorer. It does not connect to a running backend. GitHub Pages publishes the `docs/` folder from `main`, without a build step.

---

# Java HTTPS / Truststores

A local Java HTTPS experiment connecting a Spring microservice to a WireMock endpoint. Explore the distinct jobs of a keystore, truststore, and test certificate authority.

## 🧩 In the source

- **Present an identity.** The service config selects a PKCS12 keystore and a microservice key alias for its HTTPS listener.
- **Choose what is trusted.** The Docker command configures the JVM truststore used by outbound Java TLS connections.
- **Exercise an HTTPS hop.** /test-wiremock uses RestTemplate to call WireMock over HTTPS, with connection and read timeouts.

## 🛠️ Local starting point

```sh
docker compose config --services
# Review pom.xml and certs/generate-certs.sh first.
# Maven package orchestrates the local certificate lab.
mvn package
```

Read the Maven lifecycle before running commands: the clean lifecycle includes Docker prune cleanup. The static site does not run any build, Docker, or certificate operation.

## 🔎 Scope

This repository contains local demonstration certificate stores and development configuration. It is not a certificate authority service or proof of production TLS readiness. Replace test credentials/material and review certificate lifecycles before reuse. Do not run Maven clean without reviewing its Docker cleanup hooks.
