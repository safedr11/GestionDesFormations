package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Role;
import java.util.List;

public interface RoleService {
    Role addRole(Role entity);
    Role consultRole(Integer id);
    Role updateRole(Role entity);
    void deleteRole(Integer id);
    List<Role> getAllRoles();
}
