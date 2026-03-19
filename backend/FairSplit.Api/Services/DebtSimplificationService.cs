using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using FairSplit.Api.Data;
using FairSplit.Api;

namespace FairSplit.Api.Services;

public class DebtSimplificationService
{
    private readonly FairSplitContext _ctx;
    public DebtSimplificationService(FairSplitContext ctx)
    {
        _ctx = ctx;
    }

    public async Task<List<DebtTransactionDTO>> SimplifyAsync(Guid groupId)
    {
        // fetch members of group
        var memberIds = await _ctx.GroupMembers
            .Where(gm => gm.GroupId == groupId)
            .Select(gm => gm.UserId)
            .ToListAsync();

        // load expenses with participants
        var expenses = await _ctx.Expenses
            .Where(e => e.GroupId == groupId)
            .Include(e => e.Participants)
            .ToListAsync();

        // total paid per user
        var totalPaid = memberIds.ToDictionary(id => id, id => 0m);
        foreach (var exp in expenses)
        {
            if (totalPaid.ContainsKey(exp.PaidById))
                totalPaid[exp.PaidById] += exp.Amount;
        }

        // total owed per user
        var totalOwed = memberIds.ToDictionary(id => id, id => 0m);
        foreach (var exp in expenses)
        {
            foreach (var p in exp.Participants)
            {
                if (totalOwed.ContainsKey(p.UserId))
                    totalOwed[p.UserId] += p.AmountOwed;
            }
        }

        // balances
        var balances = memberIds.Select(id => new BalanceRecord
        {
            UserId = id,
            Balance = totalPaid[id] - totalOwed[id]
        }).ToList();

        var creditors = balances.Where(b => b.Balance > 0).OrderByDescending(b => b.Balance).ToList();
        var debtors = balances.Where(b => b.Balance < 0).OrderByDescending(b => -b.Balance).ToList();

        var i = 0; var j = 0;
        var result = new List<DebtTransactionDTO>();
        while (i < creditors.Count && j < debtors.Count)
        {
            var cred = creditors[i];
            var debt = debtors[j];
            var amount = Math.Min(cred.Balance, -debt.Balance);
            if (amount <= 0) break;

            result.Add(new DebtTransactionDTO
            {
                FromUserId = debt.UserId,
                ToUserId = cred.UserId,
                Amount = amount
            });

            cred.Balance -= amount;
            debt.Balance += amount;

            if (cred.Balance == 0) i++;
            if (debt.Balance == 0) j++;
        }

        return result;
    }
}

internal class BalanceRecord
{
    public Guid UserId { get; set; }
    public decimal Balance { get; set; }
}

public class DebtTransactionDTO
{
    public Guid FromUserId { get; set; }
    public Guid ToUserId { get; set; }
    public decimal Amount { get; set; }
}
