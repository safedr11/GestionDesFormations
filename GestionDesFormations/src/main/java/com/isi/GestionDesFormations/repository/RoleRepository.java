package com.isi.GestionDesFormations.repository;
import com.isi.GestionDesFormations.model.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
@Repository
public interface RoleRepository extends JpaRepository<Role, Integer> {}
