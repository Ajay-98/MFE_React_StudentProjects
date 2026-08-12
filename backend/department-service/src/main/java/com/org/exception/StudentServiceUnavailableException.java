package com.org.exception;

public class StudentServiceUnavailableException extends RuntimeException {
    public StudentServiceUnavailableException(String message, Throwable cause) {
        super(message, cause);
    }
}
