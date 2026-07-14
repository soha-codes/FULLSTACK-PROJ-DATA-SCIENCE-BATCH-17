package com.expensetracker.service;

import com.expensetracker.Entity.Expense;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDate;
import java.util.List;

@Getter
@AllArgsConstructor
public class DailyExpenseSummary {
    private LocalDate date;
    private List<Expense> expenses;
    private double dailyTotal;
}