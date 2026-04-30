package com.isi.GestionDesFormations.config;

import com.isi.GestionDesFormations.model.*;
import com.isi.GestionDesFormations.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Date;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired private DomaineRepository domaineRepository;
    @Autowired private ProfilRepository profilRepository;
    @Autowired private StructureRepository structureRepository;
    @Autowired private EmployeurRepository employeurRepository;
    @Autowired private FormateurRepository formateurRepository;
    @Autowired private ParticipantRepository participantRepository;
    @Autowired private FormationRepository formationRepository;
    @Autowired private InscriptionRepository inscriptionRepository;
    @Autowired private RoleRepository roleRepository;
    @Autowired private UtilisateurRepository utilisateurRepository;

    @Override
    public void run(String... args) {
        if (roleRepository.count() > 0) return;

        // --- Rôles ---
        Role adminRole        = roleRepository.save(new Role(null, "ADMIN"));
        Role responsableRole  = roleRepository.save(new Role(null, "RESPONSABLE"));
        Role userRole         = roleRepository.save(new Role(null, "USER"));

        // --- Utilisateurs ---
        utilisateurRepository.save(new Utilisateur(null, "admin",      "admin123",    adminRole));
        utilisateurRepository.save(new Utilisateur(null, "responsable","resp123",     responsableRole));
        utilisateurRepository.save(new Utilisateur(null, "user",       "user123",     userRole));

        // --- Domaines ---
        Domaine d1 = domaineRepository.save(new Domaine(null, "Informatique"));
        Domaine d2 = domaineRepository.save(new Domaine(null, "Finance"));
        Domaine d3 = domaineRepository.save(new Domaine(null, "Management"));

        // --- Profils ---
        Profil p1 = profilRepository.save(new Profil(null, "Informaticien (bac+5)"));
        Profil p2 = profilRepository.save(new Profil(null, "Gestionnaire"));
        Profil p3 = profilRepository.save(new Profil(null, "Technicien supérieur"));

        // --- Structures ---
        Structure s1 = structureRepository.save(new Structure(null, "Direction Centrale"));
        Structure s2 = structureRepository.save(new Structure(null, "Direction Régionale Nord"));
        Structure s3 = structureRepository.save(new Structure(null, "Direction Régionale Sud"));

        // --- Employeurs ---
        Employeur emp1 = employeurRepository.save(new Employeur(null, "Green Building"));
        Employeur emp2 = employeurRepository.save(new Employeur(null, "Tech Solutions SARL"));

        // --- Formateurs ---
        Formateur f1 = new Formateur(); f1.setNom("Ben Ali"); f1.setPrenom("Sami"); f1.setEmail("sami@greenbuilding.tn"); f1.setTel(12345678); f1.setType(Type.INTERNE); f1.setEmployeur(emp1);
        f1 = formateurRepository.save(f1);
        Formateur f2 = new Formateur(); f2.setNom("Chebbi"); f2.setPrenom("Leila"); f2.setEmail("leila@techsolutions.tn"); f2.setTel(98765432); f2.setType(Type.EXTERNE); f2.setEmployeur(emp2);
        f2 = formateurRepository.save(f2);

        // --- Participants ---
        Participant part1 = new Participant(); part1.setNom("Trabelsi"); part1.setPrenom("Mouna"); part1.setEmail("mouna@greenbuilding.tn"); part1.setTel(77001001); part1.setProfil(p1); part1.setStructure(s1);
        part1 = participantRepository.save(part1);
        Participant part2 = new Participant(); part2.setNom("Mzali"); part2.setPrenom("Ahmed"); part2.setEmail("ahmed@greenbuilding.tn"); part2.setTel(77002002); part2.setProfil(p2); part2.setStructure(s2);
        part2 = participantRepository.save(part2);
        Participant part3 = new Participant(); part3.setNom("Hamdi"); part3.setPrenom("Rania"); part3.setEmail("rania@greenbuilding.tn"); part3.setTel(77003003); part3.setProfil(p3); part3.setStructure(s3);
        part3 = participantRepository.save(part3);

        // --- Formations ---
        Formation form1 = new Formation(); 
        form1.setTitre("Spring Boot Avancé"); 
        form1.setAnnee(2026); 
        form1.setDuree(5); 
        form1.setBudget(1500.0); 
        form1.setStatut(Etat.EN_COURS); 
        form1.setDomaine(d1); 
        form1.setFormateur(f1);
        form1.setDateDebut(new java.util.Date(126, 2, 10)); // March 10, 2026
        form1.setDateFin(new java.util.Date(126, 2, 15));   // March 15, 2026
        form1.setNbPlaces(20);
        form1 = formationRepository.save(form1);

        Formation form2 = new Formation(); 
        form2.setTitre("Comptabilité Générale"); 
        form2.setAnnee(2026); 
        form2.setDuree(3); 
        form2.setBudget(800.0); 
        form2.setStatut(Etat.PLANIFIEE); 
        form2.setDomaine(d2); 
        form2.setFormateur(f2);
        form2.setDateDebut(new java.util.Date(126, 5, 1));  // June 1, 2026
        form2.setDateFin(new java.util.Date(126, 5, 4));    // June 4, 2026
        form2.setNbPlaces(15);
        form2 = formationRepository.save(form2);

        Formation form3 = new Formation(); 
        form3.setTitre("Leadership & Management"); 
        form3.setAnnee(2025); 
        form3.setDuree(2); 
        form3.setBudget(600.0); 
        form3.setStatut(Etat.PLANIFIEE); 
        form3.setDomaine(d3); 
        form3.setFormateur(f1);
        form3.setDateDebut(new java.util.Date(125, 10, 15)); // Nov 15, 2025
        form3.setDateFin(new java.util.Date(125, 10, 17));   // Nov 17, 2025
        form3.setNbPlaces(10);
        form3 = formationRepository.save(form3);

        Formation form4 = new Formation(); 
        form4.setTitre("Cybersécurité Fondamentaux"); 
        form4.setAnnee(2026); 
        form4.setDuree(4); 
        form4.setBudget(2000.0); 
        form4.setStatut(Etat.PLANIFIEE); 
        form4.setDomaine(d1); 
        form4.setFormateur(f2);
        form4.setDateDebut(new java.util.Date(126, 1, 20)); // Feb 20, 2026
        form4.setDateFin(new java.util.Date(126, 1, 24));   // Feb 24, 2026
        form4.setNbPlaces(5); // Small capacity for testing
        form4 = formationRepository.save(form4);

        // --- Inscriptions ---
        inscriptionRepository.save(new Inscription(null, part1, form1, new Date()));
        inscriptionRepository.save(new Inscription(null, part2, form1, new Date()));
        inscriptionRepository.save(new Inscription(null, part3, form1, new Date()));
        inscriptionRepository.save(new Inscription(null, part1, form3, new Date()));
        inscriptionRepository.save(new Inscription(null, part2, form2, new Date()));

        System.out.println("=== DONNÉES INITIALISÉES AVEC SUCCÈS ===");
        System.out.println("Comptes disponibles:");
        System.out.println("  admin / admin123       (ADMIN - accès total)");
        System.out.println("  responsable / resp123  (RESPONSABLE - stats + formations)");
        System.out.println("  user / user123         (USER - formations + participants)");
    }
}
