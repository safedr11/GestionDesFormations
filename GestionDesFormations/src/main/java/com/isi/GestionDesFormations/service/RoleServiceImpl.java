package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Role;
import com.isi.GestionDesFormations.repository.RoleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class RoleServiceImpl implements RoleService {
    @Autowired
    private RoleRepository repository;

    @Override
    public Role addRole(Role entity) {
        return repository.save(entity);
    }

    @Override
    public Role consultRole(Integer id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public Role updateRole(Role entity) {
        return repository.save(entity);
    }

    @Override
    public void deleteRole(Integer id) {
        repository.deleteById(id);
    }

    @Override
    public List<Role> getAllRoles() {
        return repository.findAll();
    }
}
