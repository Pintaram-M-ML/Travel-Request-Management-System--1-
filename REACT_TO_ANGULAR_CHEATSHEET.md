# React to Angular Quick Reference Cheatsheet

## Component Structure

### React
```tsx
import React, { useState, useEffect } from 'react';

interface Props {
  title: string;
  onSave: (data: any) => void;
}

export function MyComponent({ title, onSave }: Props) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    console.log('Component mounted');
  }, []);
  
  return (
    <div className="container">
      <h1>{title}</h1>
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>
    </div>
  );
}
```

### Angular
```typescript
import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';

@Component({
  selector: 'app-my-component',
  template: `
    <div class="container">
      <h1>{{ title }}</h1>
      <button (click)="increment()">
        Count: {{ count }}
      </button>
    </div>
  `
})
export class MyComponent implements OnInit {
  @Input() title!: string;
  @Output() save = new EventEmitter<any>();
  
  count = 0;
  
  ngOnInit() {
    console.log('Component mounted');
  }
  
  increment() {
    this.count++;
  }
}
```

## State Management

| React | Angular |
|-------|---------|
| `useState()` | Component property |
| `useEffect()` | `ngOnInit()`, `ngOnChanges()` |
| `useCallback()` | Class method |
| `useMemo()` | Pipe or getter |
| `useRef()` | `@ViewChild()` |
| `useContext()` | Service injection |

## Lifecycle Methods

| React | Angular |
|-------|---------|
| `useEffect(() => {}, [])` | `ngOnInit()` |
| `useEffect(() => {})` | `ngAfterViewChecked()` |
| `useEffect(() => { return cleanup })` | `ngOnDestroy()` |
| - | `ngOnChanges()` |
| - | `ngAfterViewInit()` |

## Data Binding

### React
```tsx
// One-way binding
<input value={name} onChange={(e) => setName(e.target.value)} />

// Conditional rendering
{isVisible && <div>Content</div>}

// List rendering
{items.map(item => <div key={item.id}>{item.name}</div>)}
```

### Angular
```html
<!-- Two-way binding -->
<input [(ngModel)]="name" />

<!-- One-way binding -->
<input [value]="name" (input)="name = $event.target.value" />

<!-- Conditional rendering -->
<div *ngIf="isVisible">Content</div>

<!-- List rendering -->
<div *ngFor="let item of items; trackBy: trackById">
  {{ item.name }}
</div>
```

## Event Handling

### React
```tsx
<button onClick={() => handleClick()}>Click</button>
<button onClick={(e) => handleClick(e)}>Click</button>
<input onChange={(e) => handleChange(e.target.value)} />
```

### Angular
```html
<button (click)="handleClick()">Click</button>
<button (click)="handleClick($event)">Click</button>
<input (change)="handleChange($event.target.value)" />
```

## Props / Input-Output

### React
```tsx
// Parent
<ChildComponent 
  data={data} 
  onUpdate={(val) => setData(val)} 
/>

// Child
interface Props {
  data: any;
  onUpdate: (val: any) => void;
}

function ChildComponent({ data, onUpdate }: Props) {
  return <button onClick={() => onUpdate(newData)}>Update</button>
}
```

### Angular
```typescript
// Parent template
<app-child 
  [data]="data" 
  (update)="handleUpdate($event)">
</app-child>

// Parent component
handleUpdate(val: any) {
  this.data = val;
}

// Child component
@Component({...})
export class ChildComponent {
  @Input() data: any;
  @Output() update = new EventEmitter<any>();
  
  updateData() {
    this.update.emit(newData);
  }
}
```

## Forms

### React (react-hook-form)
```tsx
import { useForm } from 'react-hook-form';

function MyForm() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  
  const onSubmit = (data) => console.log(data);
  
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('name', { required: true })} />
      {errors.name && <span>Required</span>}
      <button type="submit">Submit</button>
    </form>
  );
}
```

### Angular (Reactive Forms)
```typescript
import { FormBuilder, Validators } from '@angular/forms';

@Component({...})
export class MyForm {
  form = this.fb.group({
    name: ['', Validators.required]
  });
  
  constructor(private fb: FormBuilder) {}
  
  onSubmit() {
    console.log(this.form.value);
  }
}

// Template
<form [formGroup]="form" (ngSubmit)="onSubmit()">
  <input formControlName="name" />
  <span *ngIf="form.get('name')?.errors?.['required']">Required</span>
  <button type="submit">Submit</button>
</form>
```

## HTTP Requests

### React
```tsx
import { useEffect, useState } from 'react';

function MyComponent() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(setData);
  }, []);
  
  return <div>{data?.name}</div>;
}
```

### Angular
```typescript
import { HttpClient } from '@angular/common/http';

@Component({...})
export class MyComponent implements OnInit {
  data: any;
  
  constructor(private http: HttpClient) {}
  
  ngOnInit() {
    this.http.get('/api/data')
      .subscribe(data => this.data = data);
  }
}
```

## Routing

### React Router
```tsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

<BrowserRouter>
  <Link to="/about">About</Link>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
  </Routes>
</BrowserRouter>
```

### Angular Router
```typescript
// app-routing.module.ts
const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent }
];

// Template
<a routerLink="/about">About</a>
<router-outlet></router-outlet>
```

## Styling

Both use the same Tailwind CSS classes!

```html
<!-- React JSX -->
<div className="flex items-center gap-4 p-6 bg-white rounded-lg">

<!-- Angular Template -->
<div class="flex items-center gap-4 p-6 bg-white rounded-lg">
```

## Common Patterns

### Conditional Class Names

**React:**
```tsx
<div className={`base-class ${isActive ? 'active' : ''}`}>
```

**Angular:**
```html
<div class="base-class" [class.active]="isActive">
<!-- or -->
<div [ngClass]="{'base-class': true, 'active': isActive}">
```

### Async Data

**React:**
```tsx
{loading ? <Spinner /> : <Content data={data} />}
```

**Angular:**
```html
<app-spinner *ngIf="loading"></app-spinner>
<app-content *ngIf="!loading" [data]="data"></app-content>
<!-- or with async pipe -->
<app-content [data]="data$ | async"></app-content>
```

## Key Takeaways

1. **React uses functions**, Angular uses **classes**
2. **React uses hooks**, Angular uses **lifecycle methods**
3. **React uses props**, Angular uses **@Input/@Output**
4. **React re-renders**, Angular uses **change detection**
5. **Both can use Tailwind CSS** the same way
6. **Angular has built-in** routing, forms, HTTP - React needs libraries
7. **Angular uses RxJS** for async operations
8. **TypeScript is optional** in React, **required** in Angular

