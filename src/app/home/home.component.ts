import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { data, RANK_MAP } from '../data';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

interface Meaning {
  def: string;
  examples: [string, string][];
}

interface PhrasalVerb {
  verb: string;
  base: string;
  particle: string;
  translation: string;
  cat: string;
  meanings: Meaning[];
  rank: number;
  expanded?: boolean;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  rankedData: PhrasalVerb[] = [];
  
  catLabels: Record<string, string> = {
    movement: "Movimento",
    communication: "Comunicação",
    mental: "Mental",
    action: "Ação",
    relationship: "Relação"
  };

  currentSearch = '';
  currentCat = 'all';

  session: any = null;
  assessments: Record<string, any> = {};

  constructor(private sanitizer: DomSanitizer) {
    this.rankedData = data.map(item => {
      const parts = item.verb.split(' ');
      const base = parts[0];
      const particle = parts.slice(1).join(' ');
      return {
        ...item,
        base,
        particle,
        rank: RANK_MAP[item.verb] || 999,
        expanded: false
      };
    }).sort((a, b) => a.rank - b.rank);
  }

  ngOnInit() {
    this.loadSession();
  }

  loadSession() {
    const stored = localStorage.getItem('pv-benchmark-session');
    if (stored) {
      try {
        this.session = JSON.parse(stored);
        if (this.session) {
          Object.entries(this.session.answers).forEach(([verb, ans]: [string, any]) => {
            if (!ans.skipped && ans.level) this.assessments[verb] = ans;
          });
        }
      } catch (e) {}
    }
  }

  clearSession() {
    if (!confirm('Cancelar a avaliação? O progresso será perdido.')) return;
    this.session = null;
    this.assessments = {};
    localStorage.removeItem('pv-benchmark-session');
  }

  get doneCount() {
    return this.session ? Object.keys(this.session.answers).length : 0;
  }

  updateSearch(event: Event) {
    this.currentSearch = (event.target as HTMLInputElement).value;
  }

  setCategory(cat: string) {
    this.currentCat = cat;
  }

  filteredData() {
    const q = this.currentSearch.toLowerCase().trim();
    return this.rankedData.filter(item => {
      if (this.currentCat !== 'all' && item.cat !== this.currentCat) return false;
      if (!q) return true;
      
      let searchable = [item.verb, item.translation]
        .concat(item.meanings.map(m => m.def))
        .concat(item.meanings.reduce((acc: string[], m) => acc.concat(m.examples.reduce((a: string[], e) => a.concat(e), [])), []))
        .join(' ').toLowerCase();
        
      return searchable.includes(q);
    });
  }

  toggleCard(item: PhrasalVerb) {
    item.expanded = !item.expanded;
  }

  highlight(text: string, query: string): SafeHtml {
    if (!query) return this.sanitizer.bypassSecurityTrustHtml(text);
    const re = new RegExp(`(${query.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&')})`, 'gi');
    const highlighted = text.replace(re, '<mark class="highlight">$1</mark>');
    return this.sanitizer.bypassSecurityTrustHtml(highlighted);
  }
}
