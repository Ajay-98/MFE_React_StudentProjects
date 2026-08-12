package com.org.exception;

public class DepartmentServiceUnavailableException extends RuntimeException {
    public DepartmentServiceUnavailableException(String message, Throwable cause) {
        super(message, cause);
    }
}
