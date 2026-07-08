package com.taskmanager.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class TaskRequestDTO {
    @NotBlank(message = "El título es requerido")
    @Size(min = 3, max = 150, message = "Entre 3 y 150 caracteres")
    private String title;

    @Size( max = 500 )
    private String description;

    @NotNull
    private Long userId;
}
