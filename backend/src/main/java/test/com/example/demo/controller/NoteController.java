package test.com.example.demo.controller;

import org.springframework.web.bind.annotation.*;
import test.com.example.demo.model.Note;
import test.com.example.demo.repository.NoteRepository;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/notes")
@CrossOrigin(origins = "http://localhost:5173")


public class NoteController {

    private final NoteRepository repository;

    public NoteController(NoteRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Note> getNotes() {
        return repository.findAll();
    }

    @PostMapping
    public Note addNote(@RequestBody Note note) {
        note.setCreatedAt(LocalDateTime.now()); 
        return repository.save(note);
    }
}