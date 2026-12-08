using System;
using System.Collections.Generic;
using System.Linq;
using GitDiffTestRepo.Models;

namespace GitDiffTestRepo.Services;

public class UserService
{
    private readonly List<User> _users = new();

    public IReadOnlyList<User> GetAll()
    {
        return _users;
    }

    public User? GetById(int id)
    {
        return _users.FirstOrDefault(u => u.Id == id);
    }

    public User? GetByEmail(string email)
    {
        return _users.FirstOrDefault(u => u.Email == email);
    }

    public void Add(User user)
    {
        _users.Add(user);
    }

    public bool Remove(int id)
    {
        var user = GetById(id);
        if (user is null)
        {
            return false;
        }

        _users.Remove(user);
        return true;
    }

    public int CountActive()
    {
        return _users.Count(u => u.IsActive);
    }

    public IEnumerable<User> GetActive()
    {
        return _users.Where(u => u.IsActive);
    }

    public IEnumerable<User> GetInactive()
    {
        return _users.Where(u => !u.IsActive);
    }

    public void Deactivate(int id)
    {
        var user = GetById(id);
        if (user is not null)
        {
            user.IsActive = false;
        }
    }

    public void Activate(int id)
    {
        var user = GetById(id);
        if (user is not null)
        {
            user.IsActive = true;
        }
    }

    public IEnumerable<string> GetDisplayNames()
    {
        return _users.Select(u => u.GetDisplayName());
    }
}
