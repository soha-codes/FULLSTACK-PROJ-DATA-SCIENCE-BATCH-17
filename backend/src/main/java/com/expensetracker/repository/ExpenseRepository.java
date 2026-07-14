package com.expensetracker.repository;

import com.expensetracker.Entity.Expense;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExpenseRepository extends JpaRepository<Expense, Long> {

    // Used for the "filter by category" feature
    List<Expense> findByCategoryIgnoreCase(String category);

    // Used for the "search by title" feature
    List<Expense> findByTitleContainingIgnoreCase(String title);
}
