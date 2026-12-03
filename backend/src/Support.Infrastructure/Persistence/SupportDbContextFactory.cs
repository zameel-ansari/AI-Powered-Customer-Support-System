using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace Support.Infrastructure.Persistence;

public class SupportDbContextFactory
    : IDesignTimeDbContextFactory<SupportDbContext>
{
    public SupportDbContext CreateDbContext(string[] args)
    {
        var options = new DbContextOptionsBuilder<SupportDbContext>();

        options.UseSqlServer(
            "Server=localhost;Database=SupportPlatformDb;Trusted_Connection=True;TrustServerCertificate=True;");

        return new SupportDbContext(options.Options);
    }
}