package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Structure;
import com.isi.GestionDesFormations.repository.StructureRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class StructureServiceImpl implements StructureService {
    @Autowired
    private StructureRepository repository;

    @Override
    public Structure addStructure(Structure entity) {
        return repository.save(entity);
    }

    @Override
    public Structure consultStructure(Integer id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public Structure updateStructure(Structure entity) {
        return repository.save(entity);
    }

    @Override
    public void deleteStructure(Integer id) {
        repository.deleteById(id);
    }

    @Override
    public List<Structure> getAllStructures() {
        return repository.findAll();
    }
}
