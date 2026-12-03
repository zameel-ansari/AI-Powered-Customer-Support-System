
using Microsoft.EntityFrameworkCore;
using Support.Application.Interfaces;
using Support.Infrastructure.Persistence;
using Support.Infrastructure.Repositories;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<SupportDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddScoped<ISupportTicketRepository, SupportTicketRepository>();

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var app = builder.Build();
/*
using (var scope = app.Services.CreateScope())
{
    var repository = scope.ServiceProvider
        .GetRequiredService<ISupportTicketRepository>();

    Console.WriteLine("Repository DI registered successfully.");
}
*/

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
