package com.isi.GestionDesFormations.repository;
import com.isi.GestionDesFormations.model.Employeur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
@Repository
public interface EmployeurRepository extends JpaRepository<Employeur, Integer> {}
