using Microsoft.EntityFrameworkCore;
using TaskManagement.Application.Interfaces;
using TaskManagement.Domain.Entities;
using TaskManagement.Infrastructure.Data;

namespace TaskManagement.Infrastructure.Repositories;

public class ProjectRepository : IProjectRepository
{
    private readonly ApplicationDbContext _context;

    public ProjectRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<Project>> GetAllAsync() =>
        await _context.Projects.Include(p => p.Owner).ToListAsync();

    public async Task<IEnumerable<Project>> GetByOwnerAsync(Guid ownerId) =>
        await _context.Projects.Include(p => p.Owner).Where(p => p.OwnerId == ownerId).ToListAsync();

    public async Task<Project?> GetByIdAsync(Guid id) =>
        await _context.Projects.Include(p => p.Owner).FirstOrDefaultAsync(p => p.Id == id);

    public async Task AddAsync(Project project)
    {
        _context.Projects.Add(project);
        await _context.SaveChangesAsync();
    }

    public async Task UpdateAsync(Project project)
    {
        _context.Projects.Update(project);
        await _context.SaveChangesAsync();
    }

    public async Task DeleteAsync(Project project)
    {
        _context.Projects.Remove(project);
        await _context.SaveChangesAsync();
    }
}
