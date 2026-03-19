using Microsoft.EntityFrameworkCore;
namespace FairSplit.Api.Data {
  public class FairSplitContext : DbContext
  {
    public FairSplitContext(DbContextOptions<FairSplitContext> options) : base(options) { }

    public DbSet<User> Users { get; set; } = null!;
    public DbSet<Group> Groups { get; set; } = null!;
    public DbSet<GroupMember> GroupMembers { get; set; } = null!;
    public DbSet<Expense> Expenses { get; set; } = null!;
    public DbSet<ExpenseParticipant> ExpenseParticipants { get; set; } = null!;
    public DbSet<Payment> Payments { get; set; } = null!;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
      // Composite keys for join tables
      modelBuilder.Entity<GroupMember>().HasKey(gm => new { gm.UserId, gm.GroupId });
      modelBuilder.Entity<ExpenseParticipant>().HasKey(ep => new { ep.ExpenseId, ep.UserId });

      // Relationships
      modelBuilder.Entity<GroupMember>()
        .HasOne(gm => gm.Group)
        .WithMany(g => g.Members)
        .HasForeignKey(gm => gm.GroupId);

      modelBuilder.Entity<GroupMember>()
        .HasOne(gm => gm.User)
        .WithMany(u => u.Groups)
        .HasForeignKey(gm => gm.UserId);

      modelBuilder.Entity<Expense>()
        .HasOne(e => e.Group)
        .WithMany(g => g.Expenses)
        .HasForeignKey(e => e.GroupId);

      modelBuilder.Entity<Expense>()
        .HasOne(e => e.PaidBy)
        .WithMany()
        .HasForeignKey(e => e.PaidById);

      modelBuilder.Entity<ExpenseParticipant>()
        .HasOne(ep => ep.Expense)
        .WithMany(e => e.Participants)
        .HasForeignKey(ep => ep.ExpenseId);

      modelBuilder.Entity<ExpenseParticipant>()
        .HasOne(ep => ep.User)
        .WithMany()
        .HasForeignKey(ep => ep.UserId);

      modelBuilder.Entity<Payment>()
        .HasOne(p => p.FromUser)
        .WithMany()
        .HasForeignKey(p => p.FromUserId)
        .OnDelete(DeleteBehavior.Restrict);

      modelBuilder.Entity<Payment>()
        .HasOne(p => p.ToUser)
        .WithMany()
        .HasForeignKey(p => p.ToUserId)
        .OnDelete(DeleteBehavior.Restrict);

      modelBuilder.Entity<Payment>()
        .HasOne(p => p.Group)
        .WithMany()
        .HasForeignKey(p => p.GroupId);

      // Disable cascading deletes globally to avoid foreign key constraint cycles in SQL Server
      foreach (var relationship in modelBuilder.Model.GetEntityTypes().SelectMany(e => e.GetForeignKeys()))
      {
          relationship.DeleteBehavior = DeleteBehavior.Restrict;
      }
    }
  }
}
