package com.example.cliniccare.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI clinicCareOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("ClinicCare API")
                        .description("HND Project - Healthcare Appointment & EMR System")
                        .version("1.0.0"));
    }
}
