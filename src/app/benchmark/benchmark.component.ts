import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { data, RANK_MAP } from '../data';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-benchmark',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './benchmark.component.html',
  styleUrls: ['./benchmark.component.css']
})
export class BenchmarkComponent implements OnInit {
  rankedData = data.map(item => {
    const parts = item.verb.split(' ');
    return {
      ...item,
      base: parts[0],
      particle: parts.slice(1).join(' '),
      rank: RANK_MAP[item.verb] || 999
    };
  }).sort((a, b) => a.rank - b.rank);

  session: any = { currentIdx: 0, answers: {} };
  bmLevel: number | null = null;
  bmExample = '';
  showResults = false;
  resultsHtml: SafeHtml = '';

  constructor(private router: Router, private sanitizer: DomSanitizer) {}

  ngOnInit() {
    const stored = localStorage.getItem('pv-benchmark-session');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed) this.session = parsed;
      } catch(e) {}
    }
    
    // Fast-forward to the first unanswered item
    this.advanceIdx();

    if (this.session.currentIdx >= 100) {
      this.showResults = true;
      this.generateResults();
    }
  }

  advanceIdx() {
    while (this.session.currentIdx < 100 && this.session.answers[this.rankedData[this.session.currentIdx].verb] !== undefined) {
      this.session.currentIdx++;
    }
  }

  saveSession() {
    localStorage.setItem('pv-benchmark-session', JSON.stringify(this.session));
  }

  get currentItem() {
    return this.session.currentIdx < 100 ? this.rankedData[this.session.currentIdx] : null;
  }

  get doneCount() {
    return Object.keys(this.session.answers).length;
  }

  setBmLevel(level: number) {
    this.bmLevel = level;
  }

  updateBmExample(event: Event) {
    this.bmExample = (event.target as HTMLTextAreaElement).value;
  }

  submitVerb() {
    if (!this.bmLevel || !this.currentItem) return;
    this.session.answers[this.currentItem.verb] = {
      level: this.bmLevel,
      example: this.bmExample.trim() || null,
      skipped: false
    };
    this.bmLevel = null;
    this.bmExample = '';
    this.session.currentIdx++;
    this.saveSession();
    this.advanceIdx();
    
    if (this.session.currentIdx >= 100) {
      this.showResults = true;
      this.generateResults();
    }
  }

  skipVerb() {
    if (!this.currentItem) return;
    this.session.answers[this.currentItem.verb] = {
      level: null,
      example: null,
      skipped: true
    };
    this.bmLevel = null;
    this.bmExample = '';
    this.session.currentIdx++;
    this.saveSession();
    this.advanceIdx();

    if (this.session.currentIdx >= 100) {
      this.showResults = true;
      this.generateResults();
    }
  }

  restartBenchmark() {
    if (!confirm('Apagar avaliação atual e reiniciar do zero?')) return;
    this.session = { currentIdx: 0, answers: {} };
    this.showResults = false;
    this.bmLevel = null;
    this.bmExample = '';
    localStorage.removeItem('pv-benchmark-session');
  }

  generateResults() {
    const ans = this.session.answers;
    const answered = Object.entries(ans).filter((e: any) => !e[1].skipped && e[1].level);
    const skipped = Object.entries(ans).filter((e: any) => e[1].skipped).length;
    const total = answered.length;
    const coverage = Math.round((total / 100) * 100);
    const avgLevel = total > 0 ? (answered.reduce((s: number, e: any) => s + (e[1].level || 0), 0) / total).toFixed(1) : '0';

    const dist: Record<number, number> = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0};
    answered.forEach((e: any) => { if (e[1].level) dist[e[1].level]++; });
    const maxDist = Math.max(dist[1], dist[2], dist[3], dist[4], dist[5], 1);

    const catNames: Record<string, string> = {movement: 'Movimento', communication: 'Comunicação', mental: 'Mental', action: 'Ação', relationship: 'Relação'};
    const catKeys = ['movement', 'communication', 'mental', 'action', 'relationship'];
    const catStats: Record<string, any> = {};
    catKeys.forEach(c => { catStats[c] = { total: 0, assessed: 0 }; });
    
    this.rankedData.forEach(item => {
      catStats[item.cat].total++;
      const a = ans[item.verb];
      if (a && !a.skipped && a.level) catStats[item.cat].assessed++;
    });

    const sortedAns = answered.slice().sort((x: any, y: any) => (RANK_MAP[x[0]] || 999) - (RANK_MAP[y[0]] || 999));
    const problems = [];
    for (let i = 0; i < sortedAns.length; i++) {
      let va = sortedAns[i][0] as string, aa = sortedAns[i][1] as any, ra = RANK_MAP[va] || 999;
      for (let j = i + 1; j < sortedAns.length; j++) {
        let vb = sortedAns[j][0] as string, ab = sortedAns[j][1] as any, rb = RANK_MAP[vb] || 999;
        if (aa.level! < ab.level! && ra < rb && (ab.level! - aa.level!) >= 2)
          problems.push({ mf: { verb: va, rank: ra, level: aa.level }, lf: { verb: vb, rank: rb, level: ab.level }, gap: ab.level! - aa.level! });
      }
    }
    problems.sort((a, b) => b.gap - a.gap);
    const topProbs: any[] = [], seenP: any = {};
    problems.forEach(p => { if (!seenP[p.mf.verb] && topProbs.length < 5) { topProbs.push(p); seenP[p.mf.verb] = 1; } });

    const coherenceScore = answered.length < 2 ? 100 : Math.max(0, Math.round(100 - (problems.length / Math.max(1, answered.length)) * 18));
    const cohColor = coherenceScore >= 80 ? 'var(--teal)' : coherenceScore >= 60 ? 'var(--amber)' : 'var(--red)';

    const priority = answered.filter((e: any) => e[1].level! <= 2)
      .sort((x: any, y: any) => (RANK_MAP[x[0]] || 999) - (RANK_MAP[y[0]] || 999)).slice(0, 10);
    const examples = answered.filter((e: any) => e[1].example).slice(0, 8);

    let heroLabel, heroMsg;
    if (coverage >= 80) { heroLabel = '🏆 Excelente cobertura'; heroMsg = 'Você demonstrou familiaridade com ' + total + ' dos 100 phrasal verbs mais usados. Foco agora: elevar os de nível baixo.'; }
    else if (coverage >= 60) { heroLabel = '📈 Boa cobertura'; heroMsg = 'Você conhece boa parte do vocabulário essencial. Há espaço para solidificar ' + (100 - total) + ' phrasal verbs importantes.'; }
    else if (coverage >= 40) { heroLabel = '🌱 Cobertura intermediária'; heroMsg = 'Base estabelecida, mas ' + (100 - total) + ' phrasal verbs frequentes ainda precisam de atenção. Priorize os de menor rank.'; }
    else { heroLabel = '🚀 Início da jornada'; heroMsg = 'Você avaliou ' + total + ' phrasal verbs. Os de rank #1 a #30 são os mais urgentes para o inglês conversacional.'; }

    let R = 40, Cx = 50, circ = 2 * Math.PI * R, dash = (coverage / 100) * circ;
    let ringColor = coverage >= 80 ? 'var(--teal)' : coverage >= 60 ? 'var(--amber)' : coverage >= 40 ? 'var(--purple)' : 'var(--accent)';
    let cohSvgDash = (coherenceScore / 100) * 150.8;

    let histHTML = [1, 2, 3, 4, 5].map(l => {
      let h = dist[l] > 0 ? Math.max(8, Math.round((dist[l] / maxDist) * 64)) : 4;
      return '<div class="hist-bar-wrap"><div class="hist-count">' + dist[l] + '</div><div class="hist-bar hb' + l + '" style="height:' + h + 'px"></div></div>';
    }).join('');

    let histLblHTML = ['Nunca vi', 'Já vi', 'Entendo', 'Uso', 'Natural'].map(lbl => '<div class="hist-label">' + lbl + '</div>').join('');

    let catHTML = catKeys.map(cat => {
      let st = catStats[cat], pct = st.total > 0 ? Math.round((st.assessed / st.total) * 100) : 0;
      return '<div><div class="cat-row-head"><span class="cat-row-name">' + catNames[cat] + '</span><span class="cat-row-pct">' + pct + '% (' + st.assessed + '/' + st.total + ')</span></div><div class="cat-bar-bg"><div class="cat-bar-fill fill-' + cat + '" style="width:' + pct + '%"></div></div></div>';
    }).join('');

    let cohLbl = coherenceScore >= 80 ? 'Conhecimento coerente' : coherenceScore >= 60 ? 'Pequenas inconsistências' : 'Inconsistências relevantes';
    let cohTxt = coherenceScore >= 80
      ? 'Seu conhecimento acompanha bem a frequência de uso — verbos mais comuns têm scores mais altos.'
      : 'Você conhece melhor alguns verbos menos frequentes do que verbos mais essenciais.' + (topProbs.length ? ' Veja abaixo:' : '');

    let cohListHTML = '';
    if (topProbs.length > 0) {
      cohListHTML = '<div class="coh-list">' + topProbs.map(p =>
        '<div class="coh-item"><div class="coh-dot" style="background:var(--red)"></div>' +
        '<span class="coh-verb"><strong>' + p.mf.verb + '</strong> (rank #' + p.mf.rank + ') &#8594; nível ' + p.mf.level + '</span>' +
        '<span style="font-size:11px;color:var(--ink-muted)">mas</span>' +
        '<span class="coh-verb"><strong>' + p.lf.verb + '</strong> (rank #' + p.lf.rank + ') &#8594; nível ' + p.lf.level + '</span>' +
        '<span class="coh-badge coh-bad">gap +' + p.gap + '</span></div>'
      ).join('') + '</div>';
    }

    let prioHTML;
    if (!priority.length) {
      prioHTML = '<p style="font-size:13px;color:var(--ink-muted);padding-top:.5rem">Nenhum phrasal verb com nível 1 ou 2. 👏</p>';
    } else {
      let prioRows = priority.map((e: any) => {
        let verb = e[0], a = e[1];
        let item = this.rankedData.find(d => d.verb === verb);
        let dots = [1, 2, 3, 4, 5].map(n => '<div class="pdot' + (n <= a.level! ? ' pd' + a.level : '') + '"></div>').join('');
        return '<div class="prio-item"><span class="prio-rank">#' + item!.rank + '</span>' +
          '<div style="flex:1"><div class="prio-verb-name">' + verb + '</div>' +
          '<div class="prio-verb-trans">' + item!.translation.split(';')[0] + '</div></div>' +
          '<div class="prio-dots">' + dots + '</div></div>';
      }).join('');
      prioHTML = '<div class="priority-list">' + prioRows + '</div>';
    }

    let exHTML = '';
    if (examples.length > 0) {
      let exItems = examples.map((e: any) => '<div class="ex-item"><div class="ex-verb-name">' + e[0] + '</div><div class="ex-text">"' + e[1].example + '"</div></div>').join('');
      exHTML = '<div class="res-card"><div class="res-card-title">Seus exemplos escritos</div><div class="ex-list">' + exItems + '</div></div>';
    }

    let html = '<div class="res-hero">' +
      '<div class="res-score-ring"><svg width="100" height="100" viewBox="0 0 100 100">' +
      '<circle cx="' + Cx + '" cy="' + Cx + '" r="' + R + '" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="9"/>' +
      '<circle cx="' + Cx + '" cy="' + Cx + '" r="' + R + '" fill="none" stroke="' + ringColor + '" stroke-width="9" stroke-linecap="round" stroke-dasharray="' + dash.toFixed(2) + ' ' + circ.toFixed(2) + '"/>' +
      '</svg><div class="res-score-num"><div class="res-score-pct">' + coverage + '%</div><div class="res-score-lbl">Cobertura</div></div></div>' +
      '<div class="res-hero-text"><h2>' + heroLabel + '</h2><p>' + heroMsg + '</p>' +
      '<div class="res-hero-stats">' +
      '<div class="res-stat"><div class="res-stat-val">' + total + '</div><div class="res-stat-lbl">Avaliados</div></div>' +
      '<div class="res-stat"><div class="res-stat-val">' + skipped + '</div><div class="res-stat-lbl">Pulados</div></div>' +
      '<div class="res-stat"><div class="res-stat-val">' + avgLevel + '</div><div class="res-stat-lbl">Nível médio</div></div>' +
      '<div class="res-stat"><div class="res-stat-val">' + coherenceScore + '%</div><div class="res-stat-lbl">Coerência</div></div>' +
      '</div></div></div>' +
      '<div class="res-g2">' +
      '<div class="res-card"><div class="res-card-title">Distribuição de proficiência</div>' +
      '<div class="hist-bars">' + histHTML + '</div><div class="hist-labels">' + histLblHTML + '</div></div>' +
      '<div class="res-card"><div class="res-card-title">Cobertura por categoria</div>' +
      '<div class="cat-rows">' + catHTML + '</div></div></div>' +
      '<div class="res-card"><div class="res-card-title">Análise de coerência do conhecimento</div>' +
      '<div class="coh-wrap">' +
      '<svg width="60" height="60" viewBox="0 0 60 60" style="flex-shrink:0">' +
      '<circle cx="30" cy="30" r="24" fill="none" stroke="var(--border)" stroke-width="7"/>' +
      '<circle cx="30" cy="30" r="24" fill="none" stroke="' + cohColor + '" stroke-width="7" stroke-linecap="round" stroke-dasharray="' + cohSvgDash.toFixed(1) + ' 150.8" transform="rotate(-90 30 30)"/>' +
      '<text x="30" y="35" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)" font-family="Fraunces,serif">' + coherenceScore + '</text>' +
      '</svg><div class="coh-text"><h3>' + cohLbl + '</h3><p>' + cohTxt + '</p></div></div>' +
      cohListHTML + '</div>' +
      '<div class="res-g2">' +
      '<div class="res-card"><div class="res-card-title">Prioridade de estudo (nível 1–2)</div>' + prioHTML + '</div>' +
      exHTML + '</div>';
    
    this.resultsHtml = this.sanitizer.bypassSecurityTrustHtml(html);
  }
}
