package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Inscription;
import com.isi.GestionDesFormations.model.Participant;
import com.isi.GestionDesFormations.repository.FormationRepository;
import com.isi.GestionDesFormations.repository.InscriptionRepository;
import com.isi.GestionDesFormations.repository.ParticipantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Date;
import java.util.List;

@Service
public class ParticipantServiceImpl implements ParticipantService {
    @Autowired
    private ParticipantRepository repository;

    @Autowired
    private FormationRepository formationRepository;

    @Autowired
    private InscriptionRepository inscriptionRepository;

    @Override
    public Participant addParticipant(Participant entity) {
        Participant saved = repository.save(entity);
        if (entity.getAssignedFormationId() != null) {
            formationRepository.findById(entity.getAssignedFormationId()).ifPresent(f -> {
                Inscription ins = new Inscription();
                ins.setParticipant(saved);
                ins.setFormation(f);
                ins.setDateInscription(new Date());
                inscriptionRepository.save(ins);
            });
        }
        return saved;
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
