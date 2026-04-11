package com.isi.GestionDesFormations.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class TestController {

    @GetMapping("/formations")
    public String formations() {
        return "USER or ADMIN access";
    }

    @GetMapping("/stats")
    public String stats() {
        return "RESPONSABLE only";
    }

    @GetMapping("/admin")
    public String admin() {
        return "ADMIN only";
    }
}