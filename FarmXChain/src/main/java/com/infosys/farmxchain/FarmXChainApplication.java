package com.infosys.farmxchain;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class FarmXChainApplication {

    public static void main(String[] args) {
        String databaseUrl = System.getenv("DATABASE_URL");
        if (databaseUrl != null && databaseUrl.startsWith("postgres")) {
            java.net.URI uri = java.net.URI.create(databaseUrl);
            String[] credentials = uri.getUserInfo().split(":", 2);
            int port = uri.getPort() < 0 ? 5432 : uri.getPort();
            System.setProperty("spring.datasource.url", "jdbc:postgresql://" + uri.getHost() + ":" + port + uri.getPath());
            System.setProperty("spring.datasource.username", credentials[0]);
            System.setProperty("spring.datasource.password", credentials[1]);
        }
        SpringApplication.run(FarmXChainApplication.class, args);
    }
}
