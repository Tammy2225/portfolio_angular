import { Component, signal, OnInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

interface Skill {
  name: string;
  level: number;
  category: 'testing' | 'programming' | 'tools' | 'database';
}

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
}

interface Experience {
  title: string;
  company: string;
  duration: string;
  description: string;
  tags: string[];
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit, OnDestroy {
  protected readonly title = signal('Tanmay Sehgal - QA Engineer Portfolio');
  
  protected isMobileMenuOpen = signal(false);
  date = new Date()
  protected contactForm: FormGroup;
  protected isFormSubmitting = signal(false);
  protected formSubmissionMessage = signal('');
  protected showNotification = signal(false);
  protected notificationType = signal<'success' | 'error'>('success');
  
  protected skills = signal<Skill[]>([
    { name: 'Manual Testing', level: 95, category: 'testing' },
    { name: 'Functional Testing', level: 90, category: 'testing' },
    { name: 'QA Testing', level: 95, category: 'testing' },
    { name: 'API Testing', level: 85, category: 'testing' },
    
    { name: 'Python', level: 85, category: 'programming' },
    { name: 'SQL', level: 85, category: 'programming' },
    { name: 'JavaScript', level: 70, category: 'programming' },
    { name: 'C++', level: 65, category: 'programming' },
    
    { name: 'Linux', level: 90, category: 'tools' },
    { name: 'SDLC', level: 88, category: 'tools' },
    { name: 'Selenium', level: 75, category: 'tools' },
    { name: 'JIRA', level: 82, category: 'tools' },
    
    { name: 'MySQL', level: 85, category: 'database' },
    { name: 'MongoDB', level: 70, category: 'database' },
    { name: 'Data Analysis', level: 80, category: 'database' },
    { name: 'Querying', level: 90, category: 'database' }
  ]);
  
  protected projects = signal<Project[]>([
    {
      id: 1,
      title: 'E-Commerce Website Manual Testing',
      description: 'Comprehensive manual testing project for an e-commerce platform validating core user functionalities such as user registration, login, payment flows, and checkout workflows.',
      image: '🛒',
      tags: ['Manual Testing', 'Functional Testing', 'UI Testing', 'Payment Testing'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 2,
      title: 'Emotion Detection System Testing',
      description: 'Performed end-to-end testing for an AI-based emotion detection system designed for children with emotional difficulties. Validated accuracy, performance, and user experience.',
      image: '😊',
      tags: ['Python', 'ML Testing', 'Performance Testing', 'Usability Testing'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 3,
      title: 'Experience Tracker Web App Testing',
      description: 'Complete QA testing suite for a Python-based web application that helps in tracking professional experiences and creating insightful analytics for career growth.',
      image: '📈',
      tags: ['Python', 'SQL', 'API Testing', 'Data Validation'],
      liveUrl: '#',
      githubUrl: '#'
    }
  ]);
  
  protected experiences = signal<Experience[]>([
    {
      title: 'Quality Assurance Intern',
      company: 'Tech Company',
      duration: 'Sep 2023 - Present',
      description: 'Working on comprehensive quality assurance for web applications, performing manual testing, bug identification, and QA/QC procedure implementation. Collaborated with development teams to enhance software reliability and user experience.',
      tags: ['Manual Testing', 'QA/QC', 'Bug Tracking', 'Testing Documentation']
    }
  ]);
  
  protected personalInfo = {
    name: 'Tanmay Sehgal',
    title: 'Quality Assurance Engineer & Software Testing Expert',
    description: 'I specialize in manual testing, automation, and ensuring software quality with expertise in Python, SQL, and testing methodologies to deliver robust, bug-free applications.',
    email: 'tsehgal@gmail.com',
    phone: '+91-8168213036',
    linkedin: 'linkedin.com/in/tanmaysehgal',
    github: 'github.com/tanmaysehgal',
    location: 'Chandigarh, India'
  };
  
  protected skillsAnimated = signal(false);
  protected activeSection = signal('');
  
  @ViewChild('mobileMenu') mobileMenuRef!: ElementRef;
  
  private scrollListener?: () => void;
  private resizeListener?: () => void;
  
  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }
  
  ngOnInit(): void {
    this.initializeEventListeners();
    this.initializeIntersectionObserver();
    this.startTypewriterEffect();
  }
  
  ngOnDestroy(): void {
    if (this.scrollListener) window.removeEventListener('scroll', this.scrollListener);
    if (this.resizeListener) window.removeEventListener('resize', this.resizeListener);
  }
  
  protected toggleMobileMenu(): void {
    this.isMobileMenuOpen.set(!this.isMobileMenuOpen());
    document.body.style.overflow = this.isMobileMenuOpen() ? 'hidden' : '';
  }
  
  protected closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
    document.body.style.overflow = '';
  }
  
  protected async onSubmitContactForm(): Promise<void> {
    if (this.contactForm.valid) {
      this.isFormSubmitting.set(true);
      const formData: ContactForm = this.contactForm.value;
      
      try {
        await this.submitContactForm(formData);
        this.contactForm.reset();
        this.showSuccessNotification('Message sent successfully! I\'ll get back to you soon.');
      } catch (error) {
        this.showErrorNotification('Failed to send message. Please try again.');
      } finally {
        this.isFormSubmitting.set(false);
      }
    } else {
      this.markFormGroupTouched();
      this.showErrorNotification('Please fill in all required fields correctly.');
    }
  }
  
  private async submitContactForm(data: ContactForm): Promise<void> {
    return new Promise(resolve => {
      setTimeout(() => {
        console.log('Contact form submitted:', data);
        resolve();
      }, 2000);
    });
  }
  
  private markFormGroupTouched(): void {
    Object.keys(this.contactForm.controls).forEach(key => {
      this.contactForm.get(key)?.markAsTouched();
    });
  }
  
  protected getFieldError(fieldName: string): string {
    const field = this.contactForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) return `${fieldName} is required`;
      if (field.errors['email']) return 'Please enter a valid email';
      if (field.errors['minlength']) return `${fieldName} is too short`;
    }
    return '';
  }
  
  private showSuccessNotification(message: string): void {
    this.formSubmissionMessage.set(message);
    this.notificationType.set('success');
    this.showNotification.set(true);
    this.hideNotificationAfterDelay();
  }
  
  private showErrorNotification(message: string): void {
    this.formSubmissionMessage.set(message);
    this.notificationType.set('error');
    this.showNotification.set(true);
    this.hideNotificationAfterDelay();
  }
  
  private hideNotificationAfterDelay(): void {
    setTimeout(() => {
      this.showNotification.set(false);
    }, 4000);
  }
  
  protected hideNotification(): void {
    this.showNotification.set(false);
  }
  
  protected getSkillsByCategory(category: string): Skill[] {
    return this.skills().filter(skill => skill.category === category);
  }
  
  protected getSkillDots(level: number): boolean[] {
    const dots = Array(5).fill(false);
    const activeDots = Math.ceil(level / 20);
    for (let i = 0; i < activeDots; i++) dots[i] = true;
    return dots;
  }
  
  protected scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      this.closeMobileMenu();
    }
  }
  
  private initializeEventListeners(): void {
    this.scrollListener = () => this.handleScroll();
    this.resizeListener = () => this.handleResize();
    
    window.addEventListener('scroll', this.scrollListener);
    window.addEventListener('resize', this.resizeListener);
    
    document.addEventListener('click', (event) => {
      const target = event.target as HTMLElement;
      const mobileMenu = document.getElementById('mobile-menu');
      const mobileToggle = document.getElementById('mobile-menu-toggle');
      
      if (this.isMobileMenuOpen() && 
          mobileMenu && 
          !mobileMenu.contains(target) && 
          !mobileToggle?.contains(target)) {
        this.closeMobileMenu();
      }
    });
  }
  
  private handleScroll(): void {
    const navbar = document.querySelector('.navbar') as HTMLElement;
    if (navbar) {
      if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
      } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
      }
    }
    this.updateActiveSection();
  }
  
  private handleResize(): void {
    if (window.innerWidth > 768 && this.isMobileMenuOpen()) {
      this.closeMobileMenu();
    }
  }
  
  private updateActiveSection(): void {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = (section as HTMLElement).offsetTop - 100;
      if (window.pageYOffset >= sectionTop) {
        current = section.getAttribute('id') || '';
      }
    });
    
    this.activeSection.set(current);
  }
  
  private initializeIntersectionObserver(): void {
    const skillsSection = document.getElementById('skills');
    if (!skillsSection) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.skillsAnimated()) {
          this.skillsAnimated.set(true);
          this.animateSkills();
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.5
    });

    observer.observe(skillsSection);
  }
  
  private animateSkills(): void {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach((bar, index) => {
      const element = bar as HTMLElement;
      const targetWidth = element.style.width;
      
      element.style.width = '0%';
      
      setTimeout(() => {
        element.style.width = targetWidth;
      }, index * 200);
    });
  }
  
  private startTypewriterEffect(): void {
    setTimeout(() => {
      const subtitle = document.querySelector('.hero-subtitle');
      if (!subtitle) return;
      
      const text = this.personalInfo.title;
      let index = 0;
      subtitle.textContent = '';
      
      const typeInterval = setInterval(() => {
        subtitle.textContent = text.slice(0, index);
        index++;
        
        if (index > text.length) clearInterval(typeInterval);
      }, 50);
    }, 1000);
  }
  
  protected isActiveSection(sectionId: string): boolean {
    return this.activeSection() === sectionId;
  }
  
  protected trackByProjectId(index: number, project: Project): number {
    return project.id;
  }
  
  protected trackBySkillName(index: number, skill: Skill): string {
    return skill.name;
  }
  
  protected trackByExperienceTitle(index: number, experience: Experience): string {
    return experience.title;
  }
}
