package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Formation;
import com.isi.GestionDesFormations.repository.FormationRepository;
import com.isi.GestionDesFormations.repository.InscriptionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import java.util.Calendar;
import java.util.List;

@Service
public class FormationServiceImpl implements FormationService {
    @Autowired
    private FormationRepository repository;

    @Autowired
    private InscriptionRepository inscriptionRepository;

    private void validateStatut(Formation entity) {
        if (entity.getStatut() == com.isi.GestionDesFormations.model.Etat.EN_COURS || 
            entity.getStatut() == com.isi.GestionDesFormations.model.Etat.TERMINEE) {
            long count = 0;
            if (entity.getId() != null) {
                count = inscriptionRepository.countByFormationId(entity.getId());
            }
            if (count < 4) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Une formation ne peut être EN_COURS ou TERMINEE que si elle a au moins 4 participants.");
            }
        }
    }

    private void calculateAnnee(Formation entity) {
        if (entity.getDateDebut() != null) {
            Calendar cal = Calendar.getInstance();
            cal.setTime(entity.getDateDebut());
            entity.setAnnee(cal.get(Calendar.YEAR));
        }
    }

    @Override
    public Formation addFormation(Formation entity) {
        calculateAnnee(entity);
        validateStatut(entity);
        return repository.save(entity);
    }

    @Override
    public Formation consultFormation(Long id) {
        Formation f = repository.findById(id).orElse(null);
        if (f != null) {
            f.setInscriptionsCount(inscriptionRepository.countByFormationId(f.getId()));
        }
        return f;
    }

    @Override
    public Formation updateFormation(Formation entity) {
        calculateAnnee(entity);
        validateStatut(entity);
        Formation saved = repository.save(entity);
        saved.setInscriptionsCount(inscriptionRepository.countByFormationId(saved.getId()));
        return saved;
    }

    @Override
    public void deleteFormation(Long id) {
        repository.deleteById(id);
    }

    @Override
    public List<Formation> getAllFormations() {
        List<Formation> list = repository.findAll();
        list.forEach(f -> f.setInscriptionsCount(inscriptionRepository.countByFormationId(f.getId())));
        return list;
    }
}
