package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Participant;
import java.util.List;

public interface ParticipantService {
    Participant addParticipant(Participant entity);
    Participant consultParticipant(Integer id);
    Participant updateParticipant(Participant entity);
    void deleteParticipant(Integer id);
    List<Participant> getAllParticipants();
}
