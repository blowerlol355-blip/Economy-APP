using System;
using BCrypt.Net;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using FairSplit.Api.Data;
using FairSplit.Api;

namespace FairSplit.Api;

public static class SeedData
{
    public static async Task SeedAsync(FairSplitContext ctx)
    {
        // Avoid reseeding if already data exists
        if (await ctx.Users.AnyAsync()) return;

        var hashJuan = BCrypt.Net.BCrypt.HashPassword("juan123");
        var hashMaria = BCrypt.Net.BCrypt.HashPassword("maria123");
        var hashCarlos = BCrypt.Net.BCrypt.HashPassword("carlos123");
        var u1 = new User { Id = Guid.NewGuid(), Email = "juan@example.com", Name = "Juan", PasswordHash = hashJuan, CreatedAt = DateTime.UtcNow, UpdatedAt = DateTime.UtcNow };
        var u2 = new User { Id = Guid.NewGuid(), Email = "maria@example.com", Name = "María", PasswordHash = hashMaria, CreatedAt = DateTime.UtcNow, UpdatedAt = DateTime.UtcNow };
        var u3 = new User { Id = Guid.NewGuid(), Email = "carlos@example.com", Name = "Carlos", PasswordHash = hashCarlos, CreatedAt = DateTime.UtcNow, UpdatedAt = DateTime.UtcNow };

        // Group
        var g = new Group
        {
            Id = Guid.NewGuid(),
            Name = "Viaje a la playa",
            Description = "Gastos del viaje de playa",
            CreatedById = u1.Id,
            CreatedAt = DateTime.UtcNow
        };

        // Members
        var m1 = new GroupMember { UserId = u1.Id, GroupId = g.Id, JoinedAt = DateTime.UtcNow, Role = "Admin" };
        var m2 = new GroupMember { UserId = u2.Id, GroupId = g.Id, JoinedAt = DateTime.UtcNow, Role = "Member" };
        var m3 = new GroupMember { UserId = u3.Id, GroupId = g.Id, JoinedAt = DateTime.UtcNow, Role = "Member" };

        // Expenses with participants
        var e1 = new Expense
        {
            Id = Guid.NewGuid(), GroupId = g.Id, PaidById = u1.Id, Amount = 120.0m, Description = "Hotel",
            Category = "Alojamiento", CreatedAt = DateTime.UtcNow, SplitType = "Equal",
            Participants = new System.Collections.Generic.List<ExpenseParticipant>
            {
                new ExpenseParticipant { UserId = u1.Id, AmountOwed = 0m },
                new ExpenseParticipant { UserId = u2.Id, AmountOwed = 60m },
                new ExpenseParticipant { UserId = u3.Id, AmountOwed = 60m }
            }
        };

        var e2 = new Expense
        {
            Id = Guid.NewGuid(), GroupId = g.Id, PaidById = u2.Id, Amount = 40.0m, Description = "Comidas",
            Category = "Comida", CreatedAt = DateTime.UtcNow, SplitType = "Equal",
            Participants = new System.Collections.Generic.List<ExpenseParticipant>
            {
                new ExpenseParticipant { UserId = u1.Id, AmountOwed = 20m },
                new ExpenseParticipant { UserId = u2.Id, AmountOwed = 0m },
                new ExpenseParticipant { UserId = u3.Id, AmountOwed = 20m }
            }
        };

        var e3 = new Expense
        {
            Id = Guid.NewGuid(), GroupId = g.Id, PaidById = u3.Id, Amount = 60m, Description = "Transporte",
            Category = "Transporte", CreatedAt = DateTime.UtcNow, SplitType = "Exact",
            Participants = new System.Collections.Generic.List<ExpenseParticipant>
            {
                new ExpenseParticipant { UserId = u1.Id, AmountOwed = 20m },
                new ExpenseParticipant { UserId = u2.Id, AmountOwed = 20m },
                new ExpenseParticipant { UserId = u3.Id, AmountOwed = 20m }
            }
        };

        ctx.Users.AddRange(u1, u2, u3);
        ctx.Groups.Add(g);
        ctx.GroupMembers.AddRange(m1, m2, m3);
        ctx.Expenses.AddRange(e1, e2, e3);
        // Ensure participants are added via cascade
        await ctx.SaveChangesAsync();
    }
}
