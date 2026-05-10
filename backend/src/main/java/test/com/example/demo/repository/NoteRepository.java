package test.com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import test.com.example.demo.model.Note;


public interface NoteRepository extends JpaRepository<Note, Long> {
    

    // we wil only write this code here if any custom database operation is needed.
} 