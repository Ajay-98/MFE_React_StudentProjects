package com.orgapp.orgdept.exception;

public class StudentServiceUnavailableException extends RuntimeException {
    public StudentServiceUnavailableException(String message, Throwable cause) {
        super(message, cause);
    }
}
