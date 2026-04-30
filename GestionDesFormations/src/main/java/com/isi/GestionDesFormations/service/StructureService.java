package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Structure;
import java.util.List;

public interface StructureService {
    Structure addStructure(Structure entity);
    Structure consultStructure(Integer id);
    Structure updateStructure(Structure entity);
    void deleteStructure(Integer id);
    List<Structure> getAllStructures();
}
