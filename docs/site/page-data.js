window.PROJECT = {
  "repo": "Microservice-With-Truststore-and-Keystore-HTTPS",
  "name": "Java HTTPS / Truststores",
  "mark": "shield",
  "accent": "#4f6a62",
  "soft": "#eaf0ea",
  "eyebrow": "JAVA / SPRING / WIREMOCK",
  "title": "Identity on one side.",
  "italic": "Trust on the other.",
  "intro": "A local Java HTTPS experiment connecting a Spring microservice to a WireMock endpoint. Explore the distinct jobs of a keystore, truststore, and test certificate authority.",
  "tags": [
    "Java 17 source",
    "Local HTTPS experiment",
    "WireMock target"
  ],
  "figure": [
    "TEST CERTIFICATE AUTHORITY",
    "KEYSTORE + TRUSTSTORE",
    "SPRING → WIREMOCK"
  ],
  "heroCode": "GET /test-wiremock\n       ↓\nhttps://wiremock:9091/test-endpoint",
  "facts": [
    [
      "8041",
      "LOCAL SERVICE PORT"
    ],
    [
      "9091",
      "WIREMOCK HTTPS PORT"
    ],
    [
      "PKCS12",
      "CONFIGURED STORE TYPE"
    ],
    [
      "Local",
      "TEST CERTIFICATE MATERIAL"
    ]
  ],
  "features": [
    [
      "Present an identity.",
      "The service config selects a PKCS12 keystore and a microservice key alias for its HTTPS listener."
    ],
    [
      "Choose what is trusted.",
      "The Docker command configures the JVM truststore used by outbound Java TLS connections."
    ],
    [
      "Exercise an HTTPS hop.",
      "/test-wiremock uses RestTemplate to call WireMock over HTTPS, with connection and read timeouts."
    ]
  ],
  "flow": [
    "Generated local CA / certificates",
    "Server identity + JVM trust anchors",
    "GET /test-wiremock → WireMock"
  ],
  "code": "return builder\n    .setConnectTimeout(Duration.ofSeconds(10))\n    .setReadTimeout(Duration.ofSeconds(10))\n    .build();",
  "codeFile": "src/main/java/com/brianlukonsolo/config/RestTemplateConfig.java",
  "start": "docker compose config --services\n# Review pom.xml and certs/generate-certs.sh first.\n# Maven package orchestrates the local certificate lab.\nmvn package",
  "startNote": "Read the Maven lifecycle before running commands: the clean lifecycle includes Docker prune cleanup. The static site does not run any build, Docker, or certificate operation.",
  "scope": "This repository contains local demonstration certificate stores and development configuration. It is not a certificate authority service or proof of production TLS readiness. Replace test credentials/material and review certificate lifecycles before reuse. Do not run Maven clean without reviewing its Docker cleanup hooks.",
  "sources": [
    "pom.xml",
    "docker-compose.yml",
    "Dockerfile",
    "src/main/resources/application.properties",
    "src/main/java/com/brianlukonsolo/controller/WiremockTestController.java"
  ],
  "demo": "stores",
  "demoTitle": "Separate identity from trust.",
  "demoDescription": "Select an artifact to see its role in this repository. The preview does not parse private keys, establish TLS, or validate certificates.",
  "fields": [
    [
      "artifact",
      "Inspect an artifact",
      "keystore",
      [
        "keystore",
        "truststore",
        "controller",
        "certificate-authority"
      ]
    ]
  ],
  "action": "Inspect role",
  "test": "identity"
};
