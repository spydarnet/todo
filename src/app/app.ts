import { html, css, LitElement, unsafeCSS } from 'lit';
import { customElement, state, query } from 'lit/decorators.js';
import { Router } from '@vaadin/router';
import { routes } from './app-routing.js';
import { defineComponents, IgcAvatarComponent, IgcButtonComponent, IgcButtonGroupComponent, IgcDialogComponent, IgcDropdownComponent, IgcDropdownItemComponent, IgcIconButtonComponent, IgcIconComponent, IgcInputComponent, IgcNavbarComponent, IgcSelectComponent, IgcToggleButtonComponent } from 'igniteui-webcomponents';
import { ifDefined } from 'lit/directives/if-defined.js';
import baseStyles from '/src/app/base-view-styles.css?inline';

defineComponents(IgcNavbarComponent, IgcIconButtonComponent, IgcIconComponent, IgcAvatarComponent, IgcDropdownComponent, IgcDropdownItemComponent, IgcButtonGroupComponent, IgcToggleButtonComponent, IgcDialogComponent, IgcInputComponent, IgcSelectComponent, IgcButtonComponent);

@customElement('app-root')
export default class App extends LitElement {
  static styles = css`
    :host {
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      overflow: hidden;
    }
    .app-bar {
      color: white;
      background-color: #3F51B5;
      height: max-content;
      min-width: min-content;
    }
    .view-container {
      overflow: auto;
      display: block;
      min-width: 0;
      min-height: 0;
      flex-grow: 1;
      flex-basis: 0;
    }
    .icon-button::part(base) {
      color: white;
    }
    .dropdown {
      left: 0;
      top: 0;
      position: absolute;
      min-width: min-content;
    }
    .button-group {
      height: max-content;
      min-width: min-content;
      flex-shrink: 0;
    }
    .input {
      margin: 0 0 16px;
      height: max-content;
      min-width: min-content;
    }
    .select {
      margin: 0 16px 0 0;
      height: max-content;
      min-width: min-content;
      flex-grow: 1;
      flex-basis: 0;
    }
    .select_1 {
      height: max-content;
      min-width: min-content;
      flex-grow: 1;
      flex-basis: 0;
    }
    .button {
      --ig-size: var(--ig-size-medium);
      margin: 0 16px 16px 0;
      height: max-content;
    }
    .icon-button_1::part(base) {
      color: white;
    }
    .icon-button_2::part(base) {
      color: white;
    }
    .icon-button_3::part(base) {
      color: white;
    }
    .icon-button_4::part(base) {
      color: white;
    }
    .icon-button_5::part(base) {
      color: white;
    }
    .dropdown::part(base) {
      height: max-content;
    }
    .icon {
      color: white;
    }
    .h6 {
      margin: 0;
      flex-shrink: 0;
    }
    .avatar {
      margin: 0 8px 0 0;
    }
    .h6_1 {
      margin: 0 8px 0 0;
      height: max-content;
      min-width: min-content;
    }
    .icon_1 {
      --size: 24px;
      font-size: 24px;
      width: 24px;
      height: 24px;
      color: var(--ig-gray-900);
    }
    .avatar_1::part(base) {
      color: rgba(256, 256, 256, 0.8);
      background-color: #FE7659;
    }
    .icon_2 {
      --size: 24px;
      font-size: 24px;
      width: 24px;
      height: 24px;
    }
    .avatar_1_1::part(base) {
      background-color: transparent;
    }
    .avatar_1_2::part(base) {
      background-color: transparent;
    }
    .avatar_1_3::part(base) {
      background-color: transparent;
    }
    .avatar_1_4::part(base) {
      background-color: transparent;
    }
    .avatar_1_5::part(base) {
      background-color: transparent;
    }
    .avatar_1_6::part(base) {
      background-color: transparent;
    }
    .avatar_1_7::part(base) {
      background-color: transparent;
    }
    .avatar_1_8::part(base) {
      background-color: transparent;
    }
    .row-layout {
      display: flex;
    }
    .group {
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      gap: 1rem;
      overflow: hidden;
    }
    .group_1 {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .column-layout {
      display: flex;
      flex-direction: column;
    }
    .group_2 {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      overflow: hidden;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .group_3 {
      background-color: var(--ig-surface-500);
      justify-content: space-between;
      align-items: center;
      align-content: flex-start;
      position: relative;
      padding: 16px;
      min-width: 50px;
      min-height: 80px;
    }
    .group_4 {
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      position: relative;
      min-width: 50px;
      min-height: 50px;
    }
    .group_5 {
      background-color: rgba(256, 256, 256, 0.07);
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      gap: 24px;
      position: relative;
      padding: 24px 16px 16px;
      height: 100%;
      min-width: 80px;
      min-height: 50px;
      max-height: 100%;
    }
    .group_6 {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      position: relative;
      width: 480px;
      min-width: 50px;
      min-height: 50px;
      max-width: 480px;
    }
    .group_7 {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      position: relative;
      min-width: 50px;
      min-height: 50px;
    }
    .new-task-dialog {
      position: absolute;
    }
  `;

  @query('#icon-button')
  private iconButton?: IgcIconButtonComponent;

  @state()
  private value?: string;

  @query('#new-task-dialog')
  private newTaskDialog?: IgcDialogComponent;

  @query('#dropdown')
  private dropdown?: IgcDropdownComponent;

  render() {
    return html`
      <link href='https://fonts.googleapis.com/icon?family=Material+Icons' rel='stylesheet'>
      <style>${unsafeCSS(baseStyles)}</style>
      <igc-navbar class="app-bar">
        <igc-icon-button variant="flat" slot="start" class="icon-button">
          <span class="material-icons icon">
            dashboard
          </span>
        </igc-icon-button>
        <div class="row-layout group">
          <h6 class="h6">
            Task Management
          </h6>
        </div>
        <igc-icon-button variant="flat" slot="end" @click=${() => this.newTaskDialog?.toggle()} class="icon-button_1">
          <span class="material-icons icon">
            add_circle
          </span>
        </igc-icon-button>
        <igc-icon-button variant="flat" slot="end" class="icon-button_2">
          <span class="material-icons icon">
            share
          </span>
        </igc-icon-button>
        <igc-icon-button variant="flat" slot="end" class="icon-button_3">
          <span class="material-icons icon">
            notifications
          </span>
        </igc-icon-button>
        <igc-icon-button variant="flat" slot="end" class="icon-button_4">
          <span class="material-icons icon">
            search
          </span>
        </igc-icon-button>
        <igc-icon-button variant="flat" slot="end" class="icon-button_5">
          <span class="material-icons icon">
            account_circle
          </span>
        </igc-icon-button>
      </igc-navbar>
      <div class="row-layout group_1">
        <div class="column-layout group_2">
          <div class="row-layout group_3">
            <div class="row-layout group_4">
              <igc-avatar initials="FP" shape="circle" class="avatar avatar_1"></igc-avatar>
              <h6 class="h6_1">
                Fintech Project
              </h6>
              <igc-icon-button variant="flat" @click=${() => this.dropdown?.toggle(this.iconButton)} id="icon-button">
                <span class="material-icons">
                  keyboard_arrow_down
                </span>
              </igc-icon-button>
              <igc-dropdown id="dropdown" class="dropdown">
                <igc-dropdown-header>
                  Projects
                </igc-dropdown-header>
                <igc-dropdown-item>
                  Fintech Project
                </igc-dropdown-item>
                <igc-dropdown-item>
                  Project Name 1
                </igc-dropdown-item>
                <igc-dropdown-item>
                  Project Name 2
                </igc-dropdown-item>
                <igc-dropdown-item>
                  Project Name 3
                </igc-dropdown-item>
              </igc-dropdown>
            </div>
            <igc-button-group class="button-group">
              <igc-toggle-button @click=${() => Router.go(`/kanban-view`)}>
                <span class="material-icons">
                  dashboard
                </span>
                <span>Kanban</span>
              </igc-toggle-button>
              <igc-toggle-button @click=${() => Router.go(`/list-view`)}>
                <span class="material-icons">
                  format_list_bulleted
                </span>
                <span>List</span>
              </igc-toggle-button>
            </igc-button-group>
          </div>
          <router-outlet class="view-container"></router-outlet>
        </div>
        <div class="column-layout group_5">
          <span class="material-icons icon_1">
            group_add
          </span>
          <igc-avatar src="/src/assets/Avatar2.png" shape="circle" class="avatar_1_1"></igc-avatar>
          <igc-avatar src="/src/assets/Avatar6.png" shape="circle" class="avatar_1_2"></igc-avatar>
          <igc-avatar src="/src/assets/Avatar5.png" shape="circle" class="avatar_1_3"></igc-avatar>
          <igc-avatar src="/src/assets/Avatar3.png" shape="circle" class="avatar_1_4"></igc-avatar>
          <igc-avatar src="/src/assets/Avatar7.png" shape="circle" class="avatar_1_5"></igc-avatar>
          <igc-avatar src="/src/assets/Avatar8.png" shape="circle" class="avatar_1_6"></igc-avatar>
          <igc-avatar src="/src/assets/Avatar9.png" shape="circle" class="avatar_1_7"></igc-avatar>
          <igc-avatar src="/src/assets/Avatar10.png" shape="circle" class="avatar_1_8"></igc-avatar>
        </div>
      </div>
      <igc-dialog ?close-on-outside-click=${true} id="new-task-dialog" class="new-task-dialog">
        <p slot="title">Add New Task</p>
        <div class="column-layout group_6">
          <igc-input value=${ifDefined(this.value)} label="Task Title" ?outlined=${false} @igcChange=${(e: CustomEvent<string>) => this.value = e.detail} class="input"></igc-input>
          <div class="row-layout group_7">
            <igc-select ?outlined=${false} label="Project" placeholder="Pick a project" class="select">
              <span slot="prefix">
                <span class="material-icons icon_2">
                  assignment
                </span>
              </span>
              <igc-select-item value="Option">
                Fintech Project
              </igc-select-item>
              <igc-select-item value="Option">
                DataViz Project
              </igc-select-item>
              <igc-select-item value="Option">
                Onboarding Project
              </igc-select-item>
              <igc-select-item value="Option">
                AppBuilder Project
              </igc-select-item>
            </igc-select>
            <igc-select ?outlined=${false} label="Status" placeholder="Set Status" class="select_1">
              <span slot="prefix">
                <span class="material-icons icon_2">
                  schedule
                </span>
              </span>
              <igc-select-item value="Option">
                To Do
              </igc-select-item>
              <igc-select-item value="Option">
                In Development
              </igc-select-item>
              <igc-select-item value="Option">
                Validation
              </igc-select-item>
              <igc-select-item value="Option">
                Done
              </igc-select-item>
            </igc-select>
          </div>
        </div>
        <igc-button type="button" slot="footer" @click=${() => this.newTaskDialog?.toggle()} class="button">
          Create Task
        </igc-button>
      </igc-dialog>
    `;
  }

  firstUpdated() {
    const outlet = this.shadowRoot?.querySelector('router-outlet');
    const router = new Router(outlet);
    router.setRoutes(routes);
  }
}
