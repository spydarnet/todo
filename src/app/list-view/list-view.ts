import { html, css, LitElement, unsafeCSS } from 'lit';
import { customElement, state, query } from 'lit/decorators.js';
import { defineComponents, IgcAvatarComponent, IgcButtonComponent, IgcDialogComponent, IgcIconComponent, IgcInputComponent, IgcListComponent, IgcListItemComponent, IgcSelectComponent } from 'igniteui-webcomponents';
import { ifDefined } from 'lit/directives/if-defined.js';
import baseStyles from '/src/app/base-view-styles.css?inline';

defineComponents(IgcIconComponent, IgcAvatarComponent, IgcListComponent, IgcListItemComponent, IgcDialogComponent, IgcInputComponent, IgcSelectComponent, IgcButtonComponent);

@customElement('app-list-view')
export default class ListView extends LitElement {
  static styles = css`
    :host {
      height: 100%;
      display: flex;
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
    }
    .column-layout {
      display: flex;
      flex-direction: column;
    }
    .group {
      background-color: transparent;
      border-color: rgba(96, 96, 96, 0.15);
      border-width: 0px 3px 0px 0px;
      border-style: solid;
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      position: relative;
      min-width: 280px;
      min-height: 50px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .row-layout {
      display: flex;
    }
    .group_1 {
      background-color: #A249A5;
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      position: relative;
      margin: 0 0 16px;
      padding: 16px 24px;
      min-width: 280px;
      min-height: 80px;
    }
    .group_2 {
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .group_3 {
      background-color: #19AD87;
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      position: relative;
      margin: 0 0 16px;
      padding: 16px 24px;
      min-width: 280px;
      min-height: 80px;
    }
    .group_4 {
      background-color: #FE7659;
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      position: relative;
      margin: 0 0 16px;
      padding: 16px 24px;
      min-width: 280px;
      min-height: 80px;
    }
    .group_5 {
      background-color: #99B34D;
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      position: relative;
      margin: 0 0 16px;
      padding: 16px 24px;
      min-width: 280px;
      min-height: 80px;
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
    .icon {
      --size: 24px;
      font-size: 24px;
      width: 24px;
      height: 24px;
      color: var(--ig-surface-500);
      margin: 0 8px 0 0;
    }
    .h6 {
      color: var(--ig-surface-500);
      height: max-content;
      min-width: min-content;
    }
    .avatar::part(base) {
      color: var(--ig-surface-500);
      background-color: rgba(0, 0, 0, 0.1);
    }
    .avatar_1 {
      --ig-size: var(--ig-size-small);
    }
    .icon_1 {
      --size: 24px;
      font-size: 24px;
      width: 24px;
      height: 24px;
      color: rgba(256, 256, 256, 0.7);
    }
    .icon_2 {
      --size: 24px;
      font-size: 24px;
      width: 24px;
      height: 24px;
    }
    .icon_3 {
      color: var(--ig-surface-500);
    }
    .avatar_2::part(base) {
      color: var(--ig-surface-500);
      background-color: rgba(0, 0, 0, 0.1);
    }
    .avatar_3::part(base) {
      color: var(--ig-surface-500);
      background-color: rgba(0, 0, 0, 0.1);
    }
    .avatar_4::part(base) {
      color: var(--ig-surface-500);
      background-color: rgba(0, 0, 0, 0.1);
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
    .avatar_1_9::part(base) {
      background-color: transparent;
    }
    .avatar_1_10::part(base) {
      background-color: transparent;
    }
    .avatar_1_11::part(base) {
      background-color: transparent;
    }
    .avatar_1_12::part(base) {
      background-color: transparent;
    }
    .avatar_1_13::part(base) {
      background-color: transparent;
    }
    .avatar_1_14::part(base) {
      background-color: transparent;
    }
    .avatar_1_15::part(base) {
      background-color: transparent;
    }
    .avatar_1_16::part(base) {
      background-color: transparent;
    }
    .avatar_1_17::part(base) {
      background-color: transparent;
    }
    .list {
      margin: 0 16px 16px;
      height: max-content;
      min-width: min-content;
    }
    .new-task-dialog {
      position: absolute;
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
    .button_1 {
      right: 24px;
      bottom: 24px;
      position: absolute;
      width: max-content;
      height: max-content;
    }
    .button_1_1::part(base) {
      color: var(--ig-surface-500);
      background-color: var(--ig-secondary-500);
    }
  `;

  @state()
  private listSelectedItem?: string;

  @state()
  private listSelectedItem1?: string;

  @state()
  private listSelectedItem2?: string;

  @state()
  private listSelectedItem3?: string;

  @state()
  private value?: string;

  @query('#new-task-dialog')
  private newTaskDialog?: IgcDialogComponent;

  render() {
    return html`
      <link href='https://fonts.googleapis.com/icon?family=Material+Icons' rel='stylesheet'>
      <style>${unsafeCSS(baseStyles)}</style>
      <div class="column-layout group">
        <div class="row-layout group_1">
          <div class="row-layout group_2">
            <span class="material-icons icon">
              assignment
            </span>
            <h6 class="h6">
              To do
            </h6>
          </div>
          <igc-avatar initials="3" shape="circle" class="avatar"></igc-avatar>
        </div>
        <igc-list class="list">
          <igc-list-item ?selected=${this.listSelectedItem != null && this.listSelectedItem === '0'} @click=${() => this.listSelectedItem = '0'}>
            <igc-avatar src="/src/assets/Avatar2.png" slot="start" shape="circle" class="avatar_1 avatar_1_1"></igc-avatar>
            <div slot="title">Create brand guidelines</div>
            <div slot="subtitle">Deadline: Nov 19, 2021</div>
            <span slot="end" class="material-icons icon_1">
              attach_file
            </span>
          </igc-list-item>
          <igc-list-item ?selected=${this.listSelectedItem != null && this.listSelectedItem === '1'} @click=${() => this.listSelectedItem = '1'}>
            <igc-avatar src="/src/assets/Avatar6.png" slot="start" shape="circle" class="avatar_1 avatar_1_2"></igc-avatar>
            <div slot="title">App Preview</div>
            <div slot="subtitle">Deadline: Nov 24, 2021</div>
            <span slot="end" class="material-icons icon_1">
              attach_file
            </span>
          </igc-list-item>
          <igc-list-item ?selected=${this.listSelectedItem != null && this.listSelectedItem === '2'} @click=${() => this.listSelectedItem = '2'}>
            <igc-avatar src="/src/assets/Avatar9.png" slot="start" shape="circle" class="avatar_1 avatar_1_3"></igc-avatar>
            <div slot="title">Cloud Integration</div>
            <div slot="subtitle">Deadline: Nov 28, 2021</div>
          </igc-list-item>
        </igc-list>
      </div>
      <div class="column-layout group">
        <div class="row-layout group_3">
          <div class="row-layout group_2">
            <span class="material-icons icon">
              developer_board
            </span>
            <h6 class="h6">
              In Development
            </h6>
          </div>
          <igc-avatar initials="5" shape="circle" class="avatar_2"></igc-avatar>
        </div>
        <igc-list class="list">
          <igc-list-item ?selected=${this.listSelectedItem1 != null && this.listSelectedItem1 === '0'} @click=${() => this.listSelectedItem1 = '0'}>
            <igc-avatar src="/src/assets/Avatar6.png" slot="start" shape="circle" class="avatar_1 avatar_1_4"></igc-avatar>
            <div slot="title">Connect to DataSources</div>
            <div slot="subtitle">Deadline: Oct 28, 2021</div>
          </igc-list-item>
          <igc-list-item ?selected=${this.listSelectedItem1 != null && this.listSelectedItem1 === '1'} @click=${() => this.listSelectedItem1 = '1'}>
            <igc-avatar src="/src/assets/Avatar3.png" slot="start" shape="circle" class="avatar_1 avatar_1_5"></igc-avatar>
            <div slot="title">Build App</div>
            <div slot="subtitle">Deadline: Oct 28, 2021</div>
            <span slot="end" class="material-icons icon_1">
              attach_file
            </span>
          </igc-list-item>
          <igc-list-item ?selected=${this.listSelectedItem1 != null && this.listSelectedItem1 === '2'} @click=${() => this.listSelectedItem1 = '2'}>
            <igc-avatar src="/src/assets/Avatar5.png" slot="start" shape="circle" class="avatar_1 avatar_1_6"></igc-avatar>
            <div slot="title">Copy-Paste Update</div>
            <div slot="subtitle">Deadline: Oct 24, 2021</div>
          </igc-list-item>
          <igc-list-item ?selected=${this.listSelectedItem1 != null && this.listSelectedItem1 === '3'} @click=${() => this.listSelectedItem1 = '3'}>
            <igc-avatar src="/src/assets/Avatar2.png" slot="start" shape="circle" class="avatar_1 avatar_1_7"></igc-avatar>
            <div slot="title">Grid Data-Binding </div>
            <div slot="subtitle">Deadline: Oct 26, 2021</div>
          </igc-list-item>
          <igc-list-item ?selected=${this.listSelectedItem1 != null && this.listSelectedItem1 === '4'} @click=${() => this.listSelectedItem1 = '4'}>
            <igc-avatar src="/src/assets/Avatar10.png" slot="start" shape="circle" class="avatar_1 avatar_1_8"></igc-avatar>
            <div slot="title">Main Dashboard Design</div>
            <div slot="subtitle">Deadline: Oct 20, 2021</div>
          </igc-list-item>
        </igc-list>
      </div>
      <div class="column-layout group">
        <div class="row-layout group_4">
          <div class="row-layout group_2">
            <span class="material-icons icon">
              assignment_late
            </span>
            <h6 class="h6">
              Validation
            </h6>
          </div>
          <igc-avatar initials="4" shape="circle" class="avatar_3"></igc-avatar>
        </div>
        <igc-list class="list">
          <igc-list-item ?selected=${this.listSelectedItem2 != null && this.listSelectedItem2 === '0'} @click=${() => this.listSelectedItem2 = '0'}>
            <igc-avatar src="/src/assets/Avatar7.png" slot="start" shape="circle" class="avatar_1 avatar_1_9"></igc-avatar>
            <div slot="title">Update Samples</div>
            <div slot="subtitle">Deadline: Oct 15, 2021</div>
            <span slot="end" class="material-icons icon_1">
              attach_file
            </span>
          </igc-list-item>
          <igc-list-item ?selected=${this.listSelectedItem2 != null && this.listSelectedItem2 === '1'} @click=${() => this.listSelectedItem2 = '1'}>
            <igc-avatar src="/src/assets/Avatar6.png" slot="start" shape="circle" class="avatar_1 avatar_1_10"></igc-avatar>
            <div slot="title">Floating Toolbar</div>
            <div slot="subtitle">Deadline: Oct 14, 2021</div>
          </igc-list-item>
          <igc-list-item ?selected=${this.listSelectedItem2 != null && this.listSelectedItem2 === '2'} @click=${() => this.listSelectedItem2 = '2'}>
            <igc-avatar src="/src/assets/Avatar9.png" slot="start" shape="circle" class="avatar_1 avatar_1_11"></igc-avatar>
            <div slot="title">Input Update</div>
            <div slot="subtitle">Deadline: Oct 17, 2021</div>
            <span slot="end" class="material-icons icon_1">
              attach_file
            </span>
          </igc-list-item>
          <igc-list-item ?selected=${this.listSelectedItem2 != null && this.listSelectedItem2 === '3'} @click=${() => this.listSelectedItem2 = '3'}>
            <igc-avatar src="/src/assets/Avatar3.png" slot="start" shape="circle" class="avatar_1 avatar_1_12"></igc-avatar>
            <div slot="title">App Library</div>
            <div slot="subtitle">Deadline: Oct 16, 2021</div>
            <span slot="end" class="material-icons icon_1">
              attach_file
            </span>
          </igc-list-item>
        </igc-list>
      </div>
      <div class="column-layout group">
        <div class="row-layout group_5">
          <div class="row-layout group_2">
            <span class="material-icons icon">
              check_circle
            </span>
            <h6 class="h6">
              Done
            </h6>
          </div>
          <igc-avatar initials="5" shape="circle" class="avatar_4"></igc-avatar>
        </div>
        <igc-list class="list">
          <igc-list-item ?selected=${this.listSelectedItem3 != null && this.listSelectedItem3 === '0'} @click=${() => this.listSelectedItem3 = '0'}>
            <igc-avatar src="/src/assets/Avatar8.png" slot="start" shape="circle" class="avatar_1 avatar_1_13"></igc-avatar>
            <div slot="title">Onboarding Experience</div>
            <div slot="subtitle">October 13, 2021</div>
          </igc-list-item>
          <igc-list-item ?selected=${this.listSelectedItem3 != null && this.listSelectedItem3 === '1'} @click=${() => this.listSelectedItem3 = '1'}>
            <igc-avatar src="/src/assets/Avatar2.png" slot="start" shape="circle" class="avatar_1 avatar_1_14"></igc-avatar>
            <div slot="title">Design Specs</div>
            <div slot="subtitle">October 9, 2021</div>
          </igc-list-item>
          <igc-list-item ?selected=${this.listSelectedItem3 != null && this.listSelectedItem3 === '2'} @click=${() => this.listSelectedItem3 = '2'}>
            <igc-avatar src="/src/assets/Avatar10.png" slot="start" shape="circle" class="avatar_1 avatar_1_15"></igc-avatar>
            <div slot="title">File Parser</div>
            <div slot="subtitle">October 10, 2021</div>
            <span slot="end" class="material-icons icon_1">
              attach_file
            </span>
          </igc-list-item>
          <igc-list-item ?selected=${this.listSelectedItem3 != null && this.listSelectedItem3 === '3'} @click=${() => this.listSelectedItem3 = '3'}>
            <igc-avatar src="/src/assets/Avatar2.png" slot="start" shape="circle" class="avatar_1 avatar_1_16"></igc-avatar>
            <div slot="title">Final Mockups</div>
            <div slot="subtitle">Deadline: Oct 14, 2021</div>
          </igc-list-item>
          <igc-list-item ?selected=${this.listSelectedItem3 != null && this.listSelectedItem3 === '4'} @click=${() => this.listSelectedItem3 = '4'}>
            <igc-avatar src="/src/assets/Avatar5.png" slot="start" shape="circle" class="avatar_1 avatar_1_17"></igc-avatar>
            <div slot="title">GitHub Integration</div>
            <div slot="subtitle">September 30, 2021</div>
            <span slot="end" class="material-icons icon_1">
              attach_file
            </span>
          </igc-list-item>
        </igc-list>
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
      <igc-button variant="fab" @click=${() => this.newTaskDialog?.toggle()} class="button_1 button_1_1">
        <span class="material-icons icon_3">
          add
        </span>
      </igc-button>
    `;
  }
}
