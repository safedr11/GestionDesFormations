package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Participant;
import com.isi.GestionDesFormations.repository.ParticipantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ParticipantServiceImpl implements ParticipantService {
    @Autowired
    private ParticipantRepository repository;

    @Override
    public Participant addParticipant(Participant entity) {
        return repository.save(entity);
    }

    @Override
    public Participant consultParticipant(Integer id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public Participant updateParticipant(Participant entity) {
        return repository.save(entity);
    }

    @Override
    public void deleteParticipant(Integer id) {
        repository.deleteById(id);
    }

    @Override
    public List<Participant> getAllParticipants() {
        return repository.findAll();
    }
}
