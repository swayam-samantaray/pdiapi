import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';

type Mode = 'ADD' | 'UPDATE' | 'INACTIVE';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NgSelectModule
  ],
  templateUrl: './user-management.html',
  styleUrls: ['./user-management.scss']
})
export class UserManagement implements OnInit {

  mode: Mode = 'ADD';
  userForm!: FormGroup;

  // Mock users (later from API)
  users = [
    { id: 1, name: 'Rahul Kumar', loginId: 'rahul.k' },
    { id: 2, name: 'Amit Das', loginId: 'amit.d' },
    { id: 3, name: 'Suman Patra', loginId: 'suman.p' }
  ];

  selectedUserId: number | null = null;

  // Mock GSS/PSS master
  gssPssList = [
    { id: 1, name: 'GSS-101', type: 'GSS' },
    { id: 2, name: 'GSS-203', type: 'GSS' },
    { id: 3, name: 'PSS-001', type: 'PSS' },
    { id: 4, name: 'PSS-412', type: 'PSS' }
  ];

  // Mock access (later from API)
  userAccessView: any[] = [];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.createForm();
  }

  private createForm() {
    this.userForm = this.fb.group({
      employeeCode: [''],
      fullName: ['', Validators.required],
      email: [''],
      mobile: ['', Validators.required],
      loginId: ['', Validators.required],
      password: ['', Validators.required],
      roleName: ['', Validators.required],
      role: ['', Validators.required],
      expiryDate: [''],
      gssPss: [[]]
    });
  }

  switchMode(mode: Mode) {
    this.mode = mode;
    this.selectedUserId = null;
    this.userForm.reset();
    this.userAccessView = [];

    if (mode === 'INACTIVE') {
      this.userForm.disable();
    } else {
      this.userForm.enable();
    }

    if (mode !== 'ADD') {
      this.userForm.get('password')?.clearValidators();
    } else {
      this.userForm.get('password')?.setValidators(Validators.required);
    }
    this.userForm.get('password')?.updateValueAndValidity();
  }

  onUserSelected(userId: number) {
    this.selectedUserId = userId;

    // MOCK: Load user details
    this.userForm.patchValue({
      employeeCode: 'EMP-' + userId,
      fullName: 'User ' + userId,
      email: 'user' + userId + '@mail.com',
      mobile: '9999999999',
      loginId: 'user' + userId,
      roleName: 'Admin Role',
      role: 'ADMIN',
      gssPss: [1, 2, 3]
    });

    // MOCK: Access view
    this.userAccessView = this.gssPssList.filter(x =>
      [1, 2, 3].includes(x.id)
    );
  }

  toggleSelectAll(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    const allIds = this.gssPssList.map(x => x.id);
    this.userForm.get('gssPss')?.setValue(checked ? allIds : []);
  }

  isAllSelected(): boolean {
    const selected = this.userForm.get('gssPss')?.value || [];
    return selected.length === this.gssPssList.length;
  }

  submit() {
    console.log('MODE:', this.mode);
    console.log('DATA:', this.userForm.value);
  }

  inactivateUser() {
    console.log('Inactivating user:', this.selectedUserId);
  }
}
