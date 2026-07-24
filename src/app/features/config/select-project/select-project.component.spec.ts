import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { FormlyModule } from '@ngx-formly/core';
import { TranslateModule } from '@ngx-translate/core';
import { of } from 'rxjs';

import { MenuTreeService } from '../../menu-tree/menu-tree.service';
import { INBOX_PROJECT } from '../../project/project.const';
import { ProjectService } from '../../project/project.service';
import { SelectProjectComponent } from './select-project.component';

describe('SelectProjectComponent', () => {
  let component: SelectProjectComponent;
  let fixture: ComponentFixture<SelectProjectComponent>;
  let formControl: FormControl<string | null>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        SelectProjectComponent,
        ReactiveFormsModule,
        FormlyModule.forRoot(),
        TranslateModule.forRoot(),
        NoopAnimationsModule,
      ],
      providers: [
        {
          provide: ProjectService,
          useValue: { listInTreeOrder$: of([INBOX_PROJECT]) },
        },
        {
          provide: MenuTreeService,
          useValue: { projectFolderMap: signal(new Map()) },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SelectProjectComponent);
    component = fixture.componentInstance;
    formControl = new FormControl(INBOX_PROJECT.id);

    Object.defineProperty(component, 'formControl', {
      get: () => formControl,
      configurable: true,
    });

    component.field = {
      key: 'defaultProjectId',
      type: 'project-select',
      props: {},
      templateOptions: {},
      options: { showError: () => false },
    } as any;

    fixture.detectChanges();
  });

  it('renders the selected project in a custom select trigger', async () => {
    await fixture.whenStable();
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector(
      '.mat-mdc-select-value select-option-row',
    ) as HTMLElement | null;

    expect(component.selectedProject()).toBe(INBOX_PROJECT);
    expect(trigger).not.toBeNull();
    expect(trigger?.querySelector('.option-main-icon')?.textContent?.trim()).toBe(
      'inbox',
    );
    expect(trigger?.querySelector('.option-title')?.textContent?.trim()).toBe('Inbox');
  });
});
