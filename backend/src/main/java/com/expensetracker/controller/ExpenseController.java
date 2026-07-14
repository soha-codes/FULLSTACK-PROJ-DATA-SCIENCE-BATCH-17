package com.expensetracker.controller;

import com.expensetracker.Entity.Expense;
import com.expensetracker.service.DailyExpenseSummary;
import com.expensetracker.service.ExpenseService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/expenses")
@CrossOrigin(origins = "${app.cors.allowed-origin:http://localhost:5173}")
public class ExpenseController {

    private final ExpenseService expenseService;

    @Autowired
    public ExpenseController(ExpenseService expenseService) {
        this.expenseService = expenseService;
    }

    // GET /api/expenses  -> get all expenses (optionally filter by ?category=Food)
    @GetMapping
    public ResponseEntity<List<Expense>> getAllExpenses(
            @RequestParam(required = false) String category) {
        if (category != null && !category.isBlank()) {
            return ResponseEntity.ok(expenseService.getExpensesByCategory(category));
        }
        return ResponseEntity.ok(expenseService.getAllExpenses());
    }

    // GET /api/expenses/{id} -> get one expense
    @GetMapping("/{id}")
    public ResponseEntity<Expense> getExpenseById(@PathVariable Long id) {
        return ResponseEntity.ok(expenseService.getExpenseById(id));
    }

    // GET /api/expenses/search?title=coffee -> search by title
    @GetMapping("/search")
    public ResponseEntity<List<Expense>> searchExpenses(@RequestParam String title) {
        return ResponseEntity.ok(expenseService.searchExpensesByTitle(title));
    }

    // GET /api/expenses/total -> total of all expenses
    @GetMapping("/total")
    public ResponseEntity<Map<String, Double>> getTotal() {
        Map<String, Double> response = new HashMap<>();
        response.put("total", expenseService.getTotalExpense());
        return ResponseEntity.ok(response);
    }

    // GET /api/expenses/by-date -> expenses grouped by date, each with a daily subtotal
    @GetMapping("/by-date")
    public ResponseEntity<List<DailyExpenseSummary>> getExpensesByDate() {
        return ResponseEntity.ok(expenseService.getExpensesGroupedByDate());
    }

    // POST /api/expenses -> add new expense
    @PostMapping
    public ResponseEntity<Expense> addExpense(@Valid @RequestBody Expense expense) {
        Expense saved = expenseService.addExpense(expense);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // PUT /api/expenses/{id} -> update existing expense
    @PutMapping("/{id}")
    public ResponseEntity<Expense> updateExpense(
            @PathVariable Long id,
            @Valid @RequestBody Expense expense) {
        Expense updated = expenseService.updateExpense(id, expense);
        return ResponseEntity.ok(updated);
    }

    // DELETE /api/expenses/{id} -> delete expense
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteExpense(@PathVariable Long id) {
        expenseService.deleteExpense(id);
        return ResponseEntity.noContent().build();
    }
}