const data = [
  {
    id:"core", label:"Core Concepts", color:"#DD0031", desc:"Các khái niệm nền tảng của Angular framework.",
    groups:[
      {title:"Building blocks", items:[
        {name:"Component",sub:"Đơn vị UI cơ bản, @Component", example:"@Component({\n  selector: 'app-hello',\n  standalone: true,\n  template: '<h1>Hello {{name}}</h1>'\n})\nexport class HelloComponent {\n  name = 'Angular';\n}"},
        {name:"Module (NgModule)",sub:"Nhóm components, providers"},
        {name:"Standalone Component",sub:"Không cần NgModule (v15+)"},
        {name:"Template",sub:"HTML + Angular syntax"},
        {name:"Metadata / Decorator",sub:"@Component, @NgModule…"},
        {name:"Bootstrap",sub:"Điểm khởi động ứng dụng"},
      ]},
      {title:"Data binding", items:[
        {name:"Interpolation {{ }}",sub:"Biểu thức → DOM text"},
        {name:"Property binding [ ]",sub:"Component → DOM property"},
        {name:"Event binding ( )",sub:"DOM event → Component"},
        {name:"Two-way binding [( )]",sub:"ngModel, sync cả hai chiều"},
        {name:"@Input()",sub:"Nhận dữ liệu từ parent", example:"@Component({...})\nexport class ChildComponent {\n  @Input() title: string = '';\n}"},
        {name:"@Output() EventEmitter",sub:"Phát event lên parent", example:"@Output() changed = new EventEmitter<string>();\n\nonClick() {\n  this.changed.emit('new value');\n}"},
      ]},
      {title:"Lifecycle hooks", items:[
        {name:"ngOnInit",sub:"Sau khi khởi tạo input"},
        {name:"ngOnChanges",sub:"Khi input thay đổi"},
        {name:"ngOnDestroy",sub:"Dọn dẹp trước khi destroy"},
        {name:"ngAfterViewInit",sub:"Sau khi view render xong"},
        {name:"ngDoCheck",sub:"Change detection tùy chỉnh"},
        {name:"ngAfterContentInit",sub:"Sau khi content projected"},
      ]},
    ]
  },
  {
    id:"templates", label:"Templates & Directives", color:"#C3002F", desc:"Cú pháp template và các directive tích hợp sẵn.",
    groups:[
      {title:"Structural directives", items:[
        {name:"*ngIf / @if",sub:"Render có điều kiện", example:"@if (isLoggedIn) {\n  <p>Welcome back!</p>\n} @else {\n  <button>Log in</button>\n}"},
        {name:"*ngFor / @for",sub:"Lặp danh sách", example:"<ul>\n  @for (item of items; track item.id) {\n    <li>{{ item.name }}</li>\n  }\n</ul>"},
        {name:"*ngSwitch / @switch",sub:"Nhiều nhánh điều kiện"},
        {name:"ng-template",sub:"Template fragment"},
        {name:"ng-container",sub:"Wrapper không tạo DOM"},
        {name:"ng-content",sub:"Content projection slot"},
      ]},
      {title:"Attribute directives", items:[
        {name:"ngClass",sub:"Gán class động"},
        {name:"ngStyle",sub:"Gán style động"},
        {name:"ngModel",sub:"Two-way binding form"},
        {name:"Custom directive",sub:"@Directive + selector"},
      ]},
      {title:"Template refs & queries", items:[
        {name:"#templateRef",sub:"Biến tham chiếu local"},
        {name:"@ViewChild",sub:"Query một element/component"},
        {name:"@ViewChildren",sub:"Query danh sách"},
        {name:"@ContentChild",sub:"Query projected content"},
      ]},
      {title:"Pipes", pills:["DatePipe","CurrencyPipe","DecimalPipe","UpperCasePipe","LowerCasePipe","AsyncPipe","JsonPipe","SlicePipe","KeyValuePipe","Custom pipe"]},
    ]
  },
  {
    id:"di", label:"Dependency Injection", color:"#FF6D00", desc:"Hệ thống DI mạnh mẽ và phân cấp của Angular.",
    groups:[
      {title:"Providers", items:[
        {name:"@Injectable()",sub:"Đánh dấu service có thể inject", example:"@Injectable({\n  providedIn: 'root'\n})\nexport class AuthService { ... }"},
        {name:"providedIn: 'root'",sub:"Singleton toàn ứng dụng"},
        {name:"providers: []",sub:"Scoped tới module/component", example:"@Component({\n  selector: 'app-users',\n  providers: [UserService]\n})\nexport class UsersComponent { ... }"},
        {name:"useClass",sub:"Thay thế implementation"},
        {name:"useValue",sub:"Inject giá trị tĩnh"},
        {name:"useFactory",sub:"Inject qua factory fn"},
        {name:"useExisting",sub:"Alias cho token khác"},
      ]},
      {title:"Injection tokens", items:[
        {name:"InjectionToken<T>",sub:"Token type-safe"},
        {name:"inject() function",sub:"Inject ngoài constructor (v14+)"},
        {name:"@Inject()",sub:"Inject với token tùy chỉnh"},
        {name:"@Optional()",sub:"Không bắt buộc"},
        {name:"@Self / @SkipSelf",sub:"Kiểm soát phạm vi tìm kiếm"},
      ]},
      {title:"Hierarchical injectors", pills:["Root injector","Module injector","Component injector","Element injector","Environment injector","NodeInjector"]},
    ]
  },
  {
    id:"routing", label:"Routing & Navigation", color:"#1565C0", desc:"Điều hướng trang, lazy loading, guards và resolvers.",
    groups:[
      {title:"Cấu hình route", items:[
        {name:"RouterModule.forRoot()",sub:"Khai báo routes gốc"},
        {name:"RouterModule.forChild()",sub:"Routes của feature module"},
        {name:"provideRouter()",sub:"Standalone API (v15+)"},
        {name:"Route params /:id",sub:"Dynamic segments", example:"const routes: Routes = [\n  { path: 'user/:id', component: UserComponent }\n];"},
        {name:"Query params ?key=val",sub:"Optional search params"},
        {name:"Wildcard **",sub:"Fallback / 404 route"},
      ]},
      {title:"Navigation", items:[
        {name:"RouterLink",sub:"Directive điều hướng trong HTML"},
        {name:"Router.navigate()",sub:"Điều hướng programmatic"},
        {name:"ActivatedRoute",sub:"Đọc params, data hiện tại"},
        {name:"Router events",sub:"NavigationStart/End…"},
      ]},
      {title:"Guards & Resolvers", items:[
        {name:"canActivate",sub:"Kiểm tra trước khi vào"},
        {name:"canDeactivate",sub:"Xác nhận rời khỏi trang"},
        {name:"canLoad / canMatch",sub:"Chặn lazy load"},
        {name:"resolve",sub:"Prefetch data trước render"},
        {name:"Functional guards",sub:"inject() fn guard (v15+)"},
      ]},
      {title:"Advanced", pills:["Lazy loading","loadChildren","loadComponent","Nested routes","Named outlets","Scroll restoration","Route animations","Preloading strategy"]},
    ]
  },
  {
    id:"forms", label:"Forms", color:"#00897B", desc:"Hai phương pháp xây dựng form: Template-driven và Reactive.",
    groups:[
      {title:"Template-driven forms", items:[
        {name:"FormsModule",sub:"Import để dùng ngModel"},
        {name:"ngModel",sub:"Two-way binding field"},
        {name:"ngForm",sub:"Form container directive"},
        {name:"#f='ngForm'",sub:"Tham chiếu form instance"},
        {name:"Validators (attrs)",sub:"required, minlength…"},
      ]},
      {title:"Reactive forms", items:[
        {name:"ReactiveFormsModule",sub:"Import cho reactive"},
        {name:"FormControl",sub:"Kiểm soát một field", example:"name = new FormControl('');\n\nupdateName() {\n  this.name.setValue('Nancy');\n}"},
        {name:"FormGroup",sub:"Nhóm các controls"},
        {name:"FormArray",sub:"Mảng controls động"},
        {name:"FormBuilder",sub:"Factory tạo nhanh"},
        {name:"Validators",sub:"Validators.required, email…"},
        {name:"Custom Validators",sub:"ValidatorFn tùy chỉnh"},
        {name:"Async Validators",sub:"Kiểm tra bất đồng bộ"},
      ]},
      {title:"Form status", pills:["valid / invalid","pristine / dirty","touched / untouched","valueChanges","statusChanges","patchValue","setValue","reset()","FormRecord (v14+)"]},
    ]
  },
  {
    id:"rxjs", label:"RxJS & Async", color:"#7B1FA2", desc:"Reactive programming với RxJS Observables trong Angular.",
    groups:[
      {title:"Core RxJS", items:[
        {name:"Observable",sub:"Luồng dữ liệu bất đồng bộ"},
        {name:"Subject",sub:"Observable + Observer"},
        {name:"BehaviorSubject",sub:"Giữ giá trị hiện tại"},
        {name:"ReplaySubject",sub:"Phát lại N giá trị"},
        {name:"AsyncSubject",sub:"Chỉ phát giá trị cuối"},
      ]},
      {title:"Operators hay dùng", items:[
        {name:"map / filter / tap",sub:"Transform & side effects"},
        {name:"switchMap",sub:"Cancel inner, switch mới", example:"this.searchTerms.pipe(\n  switchMap(term => this.service.search(term))\n).subscribe(results => ...);"},
        {name:"mergeMap",sub:"Merge tất cả inner"},
        {name:"concatMap",sub:"Tuần tự từng inner"},
        {name:"exhaustMap",sub:"Bỏ qua khi đang xử lý"},
        {name:"combineLatest",sub:"Kết hợp nhiều streams"},
        {name:"forkJoin",sub:"Chờ tất cả complete"},
        {name:"debounceTime",sub:"Delay emit sau idle"},
        {name:"distinctUntilChanged",sub:"Bỏ qua giá trị trùng"},
        {name:"takeUntil / take",sub:"Hủy subscription"},
        {name:"catchError / retry",sub:"Xử lý lỗi"},
        {name:"shareReplay",sub:"Multicasting + cache"},
      ]},
      {title:"Signals (v17+)", items:[
        {name:"signal()",sub:"Reactive primitive mới", example:"count = signal(0);\n\n// Read\nconsole.log(this.count());\n\n// Update\nthis.count.set(1);\nthis.count.update(n => n + 1);"},
        {name:"computed()",sub:"Derived signal"},
        {name:"effect()",sub:"Side effect khi signal đổi"},
        {name:"toSignal()",sub:"Observable → Signal"},
        {name:"toObservable()",sub:"Signal → Observable"},
      ]},
      {title:"AsyncPipe & patterns", pills:["async pipe","Unsubscribe pattern","DestroyRef","takeUntilDestroyed","HttpClient + Observable","NgRx Effects"]},
    ]
  },
  {
    id:"http", label:"HTTP & API", color:"#0288D1", desc:"Giao tiếp HTTP với HttpClient và interceptors.",
    groups:[
      {title:"HttpClient", items:[
        {name:"HttpClientModule",sub:"Import cho HTTP (legacy)"},
        {name:"provideHttpClient()",sub:"Standalone API", example:"bootstrapApplication(AppComponent, {\n  providers: [provideHttpClient()]\n});"},
        {name:"get / post / put / delete",sub:"Các HTTP methods"},
        {name:"HttpParams",sub:"Query parameters"},
        {name:"HttpHeaders",sub:"Request headers"},
        {name:"observe: 'response'",sub:"Lấy full response"},
        {name:"responseType: 'blob'",sub:"File downloads"},
      ]},
      {title:"Interceptors", items:[
        {name:"HttpInterceptor",sub:"Class-based interceptor"},
        {name:"Functional interceptor",sub:"withInterceptors() (v15+)"},
        {name:"Auth interceptor",sub:"Gắn Bearer token"},
        {name:"Error interceptor",sub:"Xử lý lỗi toàn cục"},
        {name:"Loading interceptor",sub:"Hiển thị spinner"},
        {name:"Cache interceptor",sub:"Cache GET requests"},
      ]},
      {title:"Patterns", pills:["Retry logic","Error handling","HttpContext","transferState (SSR)","Mock testing với HttpTestingController","openapi-generator"]},
    ]
  },
  {
    id:"statemanagement", label:"State Management", color:"#E65100", desc:"Quản lý state từ đơn giản đến phức tạp.",
    groups:[
      {title:"Built-in", items:[
        {name:"Services + BehaviorSubject",sub:"Đơn giản, hiệu quả"},
        {name:"Signals (v17+)",sub:"Fine-grained reactivity"},
        {name:"@Input / @Output",sub:"Parent-child communication"},
        {name:"EventEmitter",sub:"Phát event lên cây"},
      ]},
      {title:"NgRx (Redux pattern)", items:[
        {name:"Store",sub:"Single source of truth"},
        {name:"Actions",sub:"Mô tả sự kiện xảy ra"},
        {name:"Reducers",sub:"State transitions thuần túy"},
        {name:"Selectors",sub:"Truy vấn state hiệu quả"},
        {name:"Effects",sub:"Side effects bất đồng bộ"},
        {name:"ComponentStore",sub:"Local state per component"},
        {name:"NgRx Signals",sub:"Store dựa trên Signals"},
      ]},
      {title:"Alternatives", pills:["Akita","NGXS","Elf","Rx-Angular","Tanstack Query","Simple store service","Zustand-style"]},
    ]
  },
  {
    id:"performance", label:"Performance", color:"#558B2F", desc:"Tối ưu tốc độ render và kích thước bundle.",
    groups:[
      {title:"Change detection", items:[
        {name:"Default strategy",sub:"Kiểm tra toàn bộ cây"},
        {name:"OnPush strategy",sub:"Chỉ check khi input đổi"},
        {name:"ChangeDetectorRef",sub:"Kiểm soát thủ công"},
        {name:"detach / reattach",sub:"Tách khỏi CD cycle"},
        {name:"markForCheck()",sub:"Đánh dấu cần check"},
        {name:"Zoneless (v18+)",sub:"Không cần Zone.js"},
      ]},
      {title:"Lazy loading & Code split", items:[
        {name:"Lazy routes",sub:"loadChildren / loadComponent"},
        {name:"Preloading strategy",sub:"PreloadAllModules, custom"},
        {name:"Deferred views @defer",sub:"Lazy load block (v17+)"},
        {name:"@placeholder / @loading",sub:"Loading states"},
      ]},
      {title:"Bundle optimization", pills:["Tree shaking","AOT compilation","Production build","Source maps","Bundle analyzer","esbuild (v17+)","Vite dev server","Image optimization (NgOptimizedImage)"]},
    ]
  },
  {
    id:"testing", label:"Testing", color:"#37474F", desc:"Unit, integration và e2e testing trong Angular.",
    groups:[
      {title:"Unit testing", items:[
        {name:"TestBed",sub:"Testing module environment", example:"beforeEach(async () => {\n  await TestBed.configureTestingModule({\n    imports: [HeaderComponent]\n  }).compileComponents();\n});"},
        {name:"ComponentFixture",sub:"Wrapper quanh component"},
        {name:"DebugElement",sub:"Truy cập DOM & events"},
        {name:"SpyOn / jasmine.spy",sub:"Mock functions"},
        {name:"HttpTestingController",sub:"Mock HTTP requests"},
        {name:"fakeAsync / tick",sub:"Kiểm soát thời gian"},
      ]},
      {title:"Test utilities", items:[
        {name:"Jasmine",sub:"Default test framework"},
        {name:"Jest",sub:"Nhanh hơn, snapshot"},
        {name:"Spectator",sub:"Wrapper giảm boilerplate"},
        {name:"ng-mocks",sub:"Mock toàn bộ module"},
        {name:"Angular Testing Library",sub:"User-centric queries"},
      ]},
      {title:"E2E testing", pills:["Cypress","Playwright","Protractor (deprecated)","TestCafe","WebdriverIO"]},
      {title:"CI/CD", pills:["GitHub Actions","GitLab CI","Azure DevOps","Jenkins","Nx affected","Storybook"]},
    ]
  },
  {
    id:"advanced", label:"Advanced & Ecosystem", color:"#AD1457", desc:"SSR, i18n, animations, và các tính năng nâng cao.",
    groups:[
      {title:"Rendering", items:[
        {name:"Angular Universal (SSR)",sub:"Server-side rendering"},
        {name:"SSG",sub:"Static site generation"},
        {name:"Hydration",sub:"Khôi phục state từ server"},
        {name:"AnalogJS",sub:"Meta-framework cho Angular"},
        {name:"Scully",sub:"Static site generator"},
      ]},
      {title:"Animations", items:[
        {name:"BrowserAnimationsModule",sub:"Module animations"},
        {name:"trigger / state / transition",sub:"State machine animation", example:"trigger('openClose', [\n  state('open', style({ height: '200px', opacity: 1 })),\n  state('closed', style({ height: '100px', opacity: 0.8 })),\n  transition('open => closed', [ animate('1s') ])\n])"},
        {name:"animate()",sub:"Duration + easing"},
        {name:"keyframes()",sub:"Multi-step animation"},
        {name:"AnimationBuilder",sub:"Programmatic animation"},
      ]},
      {title:"Internationalization", items:[
        {name:"@angular/localize",sub:"Official i18n solution"},
        {name:"i18n attributes",sub:"Đánh dấu text cần dịch"},
        {name:"ngx-translate",sub:"Runtime translations"},
        {name:"Transloco",sub:"Reactive i18n library"},
        {name:"ICU expressions",sub:"Plural, select, gender"},
      ]},
      {title:"Tooling & Ecosystem", pills:["Angular CLI","Nx monorepo","Angular DevTools","Compodoc","Storybook","Angular Material","CDK","PrimeNG","NGX-Bootstrap","Tailwind CSS","esbuild","Vite"]},
    ]
  },
];

const esc = (s) => (s||'').replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");

function renderSection(s, query) {
  const q = query.toLowerCase();
  const matchSection = s.label.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q);

  let groupsHtml = '';
  s.groups.forEach(g => {
    let itemsHtml = '';
    let hasMatch = false;

    if (g.items) {
      g.items.forEach(item => {
        const matches = q === '' || item.name.toLowerCase().includes(q) || (item.sub||'').toLowerCase().includes(q) || g.title.toLowerCase().includes(q);
        if (matches) {
          hasMatch = true;
          itemsHtml += `
            <div class="node" onclick="showDetail('${s.id}', '${esc(item.name)}')">
              <div class="node-title">${item.name}</div>
              ${item.sub ? `<div class="node-sub">${item.sub}</div>` : ''}
            </div>`;
        }
      });
    }

    if (g.pills) {
      let pillsHtml = '';
      g.pills.forEach(p => {
        const matches = q === '' || p.toLowerCase().includes(q) || g.title.toLowerCase().includes(q);
        if (matches) {
          hasMatch = true;
          pillsHtml += `<span class="pill" onclick="sendPrompt('Giải thích ${p} trong Angular')">${p}</span>`;
        }
      });
      if (pillsHtml) {
        itemsHtml += `<div class="pill-row">${pillsHtml}</div>`;
      }
    }

    if (hasMatch || matchSection || q === '') {
      groupsHtml += `
        <div class="sub-section">
          <div class="sub-title">${g.title}</div>
          <div class="node-grid">${itemsHtml}</div>
        </div>`;
    }
  });

  if (q !== '' && !matchSection && groupsHtml === '') return '';

  const isOpen = q !== '' ? 'open' : '';
  return `
    <div class="section" id="sec-${s.id}">
      <div class="section-header" onclick="toggleSection('${s.id}')">
        <span class="section-title">
          <span class="dot" style="background:${s.color}; color:${s.color}"></span>
          ${s.label}
        </span>
        <span class="chevron ${isOpen}" id="chev-${s.id}">▼</span>
      </div>
      <div class="section-body ${isOpen}" id="body-${s.id}">
        <p class="section-desc">${s.desc}</p>
        ${groupsHtml}
      </div>
    </div>`;
}

function render(query='') {
  document.getElementById('map').innerHTML = data.map(s => renderSection(s, query)).join('');
}

function toggleSection(id) {
  const body = document.getElementById('body-' + id);
  const chev = document.getElementById('chev-' + id);
  const isOpen = body.classList.toggle('open');
  chev.classList.toggle('open', isOpen);
}

let currentContext = '';

function showDetail(secId, name) {
  const section = data.find(s => s.id === secId);
  currentContext = section.label + ' > ' + name;
  let item = null;
  section.groups.forEach(g => {
    if (g.items) {
      const found = g.items.find(i => i.name === name);
      if (found) item = found;
    }
  });

  if (!item) return;

  const contentArea = document.getElementById('detail-content-area');
  let exampleHtml = '';
  if (item.example) {
    exampleHtml = `<div class="code-block"><pre><code>${esc(item.example)}</code></pre></div>`;
  }

  contentArea.innerHTML = `
    <div class="detail-title">${item.name}</div>
    <div class="detail-content" id="ai-container">
      <div id="item-info">
        ${item.sub || ''}
        ${exampleHtml}
      </div>
      <div id="ai-result"></div>
      <div class="action-row">
        <button class="btn-action btn-primary" onclick="sendPrompt('Cho tôi ví dụ code Angular nâng cao về ${item.name}')">
          🚀 Ví dụ nâng cao
        </button>
        <button class="btn-action" onclick="sendPrompt('Khi nào nên dùng ${item.name} trong Angular? Giải thích chi tiết.')">
          ❓ Khi nào dùng?
        </button>
        <button class="btn-action" onclick="sendPrompt('So sánh ${item.name} với các kiến trúc tương tự trong Angular')">
          ⚖️ So sánh
        </button>
      </div>
    </div>`;

  document.getElementById('detail-overlay').classList.add('open');
}

async function sendPrompt(text) {
  const aiResult = document.getElementById('ai-result');
  const infoArea = document.getElementById('item-info');
  
  // Hide initial info if it takes too much space, or keep it. Let's keep it but dim it.
  if (infoArea) infoArea.style.opacity = '0.4';

  aiResult.innerHTML = `
    <div class="loading-pulse">
      <div class="loading-bar" style="width: 100%"></div>
      <div class="loading-bar" style="width: 80%"></div>
      <div class="loading-bar" style="width: 90%"></div>
    </div>
  `;

  try {
    const res = await fetch('/api/prompt', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: text, context: currentContext })
    });

    const data = await res.json();
    if (data.error) throw new Error(data.error);

    // Simple markdown code block renderer
    const html = data.text
      .replace(/```(\w+)?\n([\s\S]+?)\n```/g, '<div class="code-block"><pre><code>$2</code></pre></div>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');

    aiResult.innerHTML = `<div class="ai-response">${html}</div>`;
  } catch (err) {
    aiResult.innerHTML = `<div style="color: #ef4444; margin-top: 1rem;">❌ ${err.message}</div>`;
  } finally {
    if (infoArea) infoArea.style.opacity = '1';
  }
}

function closeDetail(e) {
  document.getElementById('detail-overlay').classList.remove('open');
}

function filterNodes(q) { render(q); }

// Initial render
render();

// Keyboard support to close modal
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDetail();
});
