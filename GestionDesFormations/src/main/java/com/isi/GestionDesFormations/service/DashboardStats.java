package com.isi.GestionDesFormations.service;

public class DashboardStats {
    private Long totalFormations;
    private Long totalParticipants;
    private Long totalFormateurs;
    private Double budgetTotal;
    private Double budgetUtilise;
    private Double tauxUtilisationBudget;
    private Long inscritsTotal;
    private Double tauxOccupationMoyen;
    private Long formationsActives;
    private Long formationsPlanifiees;
    private Long formationsTerminees;

    public DashboardStats() {}

    // Getters et Setters
    public Long getTotalFormations() { return totalFormations; }
    public void setTotalFormations(Long totalFormations) { this.totalFormations = totalFormations; }

    public Long getTotalParticipants() { return totalParticipants; }
    public void setTotalParticipants(Long totalParticipants) { this.totalParticipants = totalParticipants; }

    public Long getTotalFormateurs() { return totalFormateurs; }
    public void setTotalFormateurs(Long totalFormateurs) { this.totalFormateurs = totalFormateurs; }

    public Double getBudgetTotal() { return budgetTotal; }
    public void setBudgetTotal(Double budgetTotal) { this.budgetTotal = budgetTotal; }

    public Double getBudgetUtilise() { return budgetUtilise; }
    public void setBudgetUtilise(Double budgetUtilise) { this.budgetUtilise = budgetUtilise; }

    public Double getTauxUtilisationBudget() { return tauxUtilisationBudget; }
    public void setTauxUtilisationBudget(Double tauxUtilisationBudget) { this.tauxUtilisationBudget = tauxUtilisationBudget; }

    public Long getInscritsTotal() { return inscritsTotal; }
    public void setInscritsTotal(Long inscritsTotal) { this.inscritsTotal = inscritsTotal; }

    public Double getTauxOccupationMoyen() { return tauxOccupationMoyen; }
    public void setTauxOccupationMoyen(Double tauxOccupationMoyen) { this.tauxOccupationMoyen = tauxOccupationMoyen; }

    public Long getFormationsActives() { return formationsActives; }
    public void setFormationsActives(Long formationsActives) { this.formationsActives = formationsActives; }

    public Long getFormationsPlanifiees() { return formationsPlanifiees; }
    public void setFormationsPlanifiees(Long formationsPlanifiees) { this.formationsPlanifiees = formationsPlanifiees; }

    public Long getFormationsTerminees() { return formationsTerminees; }
    public void setFormationsTerminees(Long formationsTerminees) { this.formationsTerminees = formationsTerminees; }
}