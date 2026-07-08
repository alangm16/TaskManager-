package com.taskmanager.app.taskmanager;

import com.taskmanager.dto.TaskRequestDTO;
import com.taskmanager.dto.TaskResponseDTO;
import com.taskmanager.entity.Task;
import com.taskmanager.entity.User;
import com.taskmanager.repository.TaskRepository;
import com.taskmanager.repository.UserRepository;
import com.taskmanager.service.TaskService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class TaskServiceTest {

    @Mock
    private TaskRepository taskRepository;

    @Mock UserRepository userRepository;

    @InjectMocks
    private TaskService taskService;

    @Test
    void createTask_Succes() {
        TaskRequestDTO request = new TaskRequestDTO();
        request.setTitle("Aprender Unit Tests");
        request.setDescription("Pruebas con Mockito");
        request.setUserId(1L);

        User mockUser = new User();
        mockUser.setId(1L);
        mockUser.setName("Alan");

        Task mockSavedTask = new Task();
        mockSavedTask.setId(100L);
        mockSavedTask.setTitle(request.getTitle());
        mockSavedTask.setDescription(request.getDescription());
        mockSavedTask.setCompleted(false);
        mockSavedTask.setUser(mockUser);

        // Le decimos a Mockito como comportarse
        when(userRepository.findById(1L)).thenReturn(Optional.of(mockUser));
        when(taskRepository.save(any(Task.class))).thenReturn(mockSavedTask);

        // Act
        TaskResponseDTO response = taskService.createTask(request);

        // Assert
        assertNotNull(response);
        assertEquals(100L, response.getId());
        assertEquals("Aprender Unit Tests", response.getTitle());

        verify(taskRepository, times(1)).save(any(Task.class));
    }

    @Test
    void createTask_UserNotFound_ThrowsException() {
        TaskRequestDTO request = new TaskRequestDTO();
        request.setTitle("Tarea fallida");
        request.setUserId(99L);

        when(userRepository.findById(99L)).thenReturn(Optional.empty());

        RuntimeException exception = assertThrows(RuntimeException.class, () -> {
            taskService.createTask(request);
        });

        assertEquals("Usuario no encontrado", exception.getMessage());

        verify(taskRepository, never()).save(any());
    }
}
