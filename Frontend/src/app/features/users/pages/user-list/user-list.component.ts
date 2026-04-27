import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { UserService } from '@app/core/services/user.service';
import { LoadingService } from '@app/core/services/loading.service';
import { User } from '@app/core/models/user.model';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnInit, OnDestroy {
  users: User[] = [];
  filteredUsers: User[] = [];
  isLoading = true;
  currentPage = 1;
  pageSize = 12;
  totalItems = 0;
  
  // Filters
  searchTerm = '';
  selectedRole: string | null = null;
  filterByNni: boolean | null = null;
  
  availableRoles = ['ADMIN', 'PARENT', 'CHILD'];

  private subscriptions: Subscription[] = [];

  constructor(
    private userService: UserService,
    private loadingService: LoadingService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  loadUsers(): void {
    this.isLoading = true;
    this.subscriptions.push(
      this.userService.getAllUsers().subscribe({
        next: (users) => {
          this.users = users;
          this.applyFilters();
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading users:', error);
          this.loadingService.error('Erreur lors du chargement des utilisateurs');
          this.isLoading = false;
        }
      })
    );
  }

  applyFilters(): void {
    let filtered = [...this.users];
    
    if (this.searchTerm) {
      filtered = filtered.filter(user => 
        user.username.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        (user.firstName + ' ' + user.lastName).toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
    
    if (this.selectedRole) {
      filtered = filtered.filter(user => 
        user.roles.includes(this.selectedRole!)
      );
    }
    
    if (this.filterByNni !== null) {
      filtered = filtered.filter(user => 
        this.filterByNni ? !!user.nni : !user.nni
      );
    }
    
    this.filteredUsers = filtered;
    this.totalItems = this.filteredUsers.length;
  }

  onSearch(term: string): void {
    this.searchTerm = term;
    this.applyFilters();
  }

  onRoleChange(role: string | null): void {
    this.selectedRole = role;
    this.applyFilters();
  }

  onNniFilterChange(value: boolean | null): void {
    this.filterByNni = value;
    this.applyFilters();
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.selectedRole = null;
    this.filterByNni = null;
    this.applyFilters();
  }

  viewUser(id: string): void {
    this.router.navigate(['/users/detail', id]);
  }

  editUser(id: string): void {
    this.router.navigate(['/users/edit', id]);
  }

  deleteUser(id: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ? Cette action est irréversible.')) {
      this.subscriptions.push(
        this.userService.deleteUser(id).subscribe({
          next: () => {
            this.loadingService.success('Utilisateur supprimé avec succès');
            this.loadUsers();
          },
          error: (error) => {
            console.error('Error deleting user:', error);
            this.loadingService.error('Erreur lors de la suppression');
          }
        })
      );
    }
  }

  createUser(): void {
    this.router.navigate(['/users/create']);
  }

  onPageChange(page: number): void {
    this.currentPage = page;
  }

  getInitials(user: User): string {
    return `${(user.firstName?.charAt(0) || '')}${(user.lastName?.charAt(0) || '')}`.toUpperCase();
  }
}