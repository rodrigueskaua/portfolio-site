<script setup lang="ts">
import { education, highlights, jobs, languages, profile, projects, skills, summary, tagline } from '~/data/content'

const asset = useAsset()
const { cvUrl } = useRuntimeConfig().public
const cvLink = cvUrl
  ? { href: cvUrl, target: '_blank', rel: 'noopener' }
  : { href: asset(profile.cv), download: '' }
</script>

<template>
  <main id="conteudo" class="main">
    <section id="resumo" class="sec profile">
      <img class="avatar" :src="asset('me.jpg')" alt="Foto de Kauã Rodrigues" width="112" height="112">
      <div>
        <h1>{{ profile.name }}</h1>
        <p class="p-role">{{ tagline }}</p>
        <p class="p-meta">{{ profile.location }}</p>
      </div>
      <div class="summary">
        <p v-for="p in summary" :key="p">{{ p }}</p>
      </div>
      <ul class="metrics" aria-label="Destaques">
        <li v-for="h in highlights" :key="h.href">
          <a class="metric" :href="h.href">
            <strong>{{ h.figure }}</strong>
            <span>{{ h.label }}</span>
            <small>{{ h.context }}</small>
            <em>{{ h.action }}<Icone name="proxima" /></em>
          </a>
        </li>
      </ul>
      <div class="actions">
        <a class="btn solid" v-bind="cvLink"><Icone name="download" />Baixar currículo</a>
        <a class="btn" :href="`mailto:${profile.email}`"><Icone name="mail" />E-mail</a>
        <a class="textlink" :href="profile.github" target="_blank" rel="noopener"><Icone name="github" />GitHub</a>
        <a class="textlink" :href="profile.linkedin" target="_blank" rel="noopener"><Icone name="linkedin" />LinkedIn</a>
      </div>
    </section>

    <section id="experiencia" class="sec">
      <h2>Experiência</h2>
      <article v-for="job in jobs" :id="job.id" :key="job.id" class="job">
        <div v-if="job.marks" class="logo-pair">
          <Logo v-for="m in job.marks" :key="m.src" :src="m.src" :initials="m.initials" :dark="m.dark" />
        </div>
        <Logo v-else :src="job.logo" :initials="job.initials" :dark="job.darkLogo" :photo="job.photo" />
        <div class="job-body">
          <h3>{{ job.role }}</h3>
          <p class="company">{{ job.company }}<span v-if="job.type"> · {{ job.type }}</span></p>
          <p class="meta">{{ job.period }} · {{ job.where }}</p>
          <p class="meta">Projetos: {{ job.projects.join(', ') }}</p>
          <span v-if="job.highlight" class="flag">{{ job.highlight }}</span>
          <ul v-if="job.bullets.length" class="bul">
            <li v-for="b in job.bullets" :key="b">{{ b }}</li>
          </ul>
          <ul v-if="job.subprojects" class="subs">
            <li v-for="sp in job.subprojects" :id="sp.name.toLowerCase().replace(' ', '-')" :key="sp.name" class="sub">
              <Logo :src="sp.logo" :initials="sp.initials" :dark="sp.dark" :wide="sp.wide" :xwide="sp.xwide" />
              <div>
                <h4>{{ sp.name }}</h4>
                <p>{{ sp.text }}</p>
                <ul class="bul">
                  <li v-for="b in sp.bullets" :key="b">{{ b }}</li>
                </ul>
                <ul class="tags"><li v-for="tg in sp.tags" :key="tg" class="tag">{{ tg }}</li></ul>
              </div>
            </li>
          </ul>
          <figure v-if="job.recognition" class="reco">
            <Galeria :images="job.recognition.images" />
            <figcaption>
              {{ job.recognition.text }}
              <span class="reco-link">
                <a class="link-btn" :href="job.recognition.link" target="_blank" rel="noopener">{{ job.recognition.linkLabel }}<Icone name="externo" /></a>
              </span>
            </figcaption>
          </figure>
          <p class="skills"><b>Tecnologias:</b> {{ job.skills.join(', ') }}</p>
        </div>
      </article>
    </section>

    <section id="projetos" class="sec">
      <h2>Projetos</h2>
      <article v-for="p in projects" :key="p.name" class="job">
        <Logo :src="p.icon" :initials="p.name.slice(0, 2)" />
        <div class="job-body">
          <h3>{{ p.name }}</h3>
          <p class="company">{{ p.kind }}</p>
          <p v-if="p.status" class="meta">{{ p.status }}</p>
          <p class="desc">{{ p.text }}</p>
          <ul class="bul">
            <li v-for="b in p.bullets" :key="b">{{ b }}</li>
          </ul>
          <Galeria :images="p.images" hero :tall="p.tall" />
          <p v-if="p.credit" class="credit">{{ p.credit }}</p>
          <p class="skills"><b>Tecnologias:</b> {{ p.stack.join(', ') }}</p>
          <div class="plinks">
            <a v-for="l in p.links" :key="l.url" class="link-btn" :href="l.url" target="_blank" rel="noopener">{{ l.label }}<Icone name="externo" /></a>
          </div>
        </div>
      </article>
    </section>

    <section id="habilidades" class="sec">
      <h2>Habilidades</h2>
      <dl class="stack">
        <template v-for="s in skills" :key="s.group">
          <dt>{{ s.group }}</dt>
          <dd><span v-for="i in s.items" :key="i" class="tag">{{ i }}</span></dd>
        </template>
      </dl>
    </section>

    <section id="formacao" class="sec">
      <h2>Formação</h2>
      <article v-for="e in education" :key="e.school" class="job edu">
        <Logo :src="e.logo" :initials="e.initials" />
        <div class="job-body">
          <header>
            <div>
              <h3>{{ e.school }}</h3>
              <p class="role-line">{{ e.course }}</p>
            </div>
            <span class="when">{{ e.period }}</span>
          </header>
        </div>
      </article>
      <p v-for="l in languages" :key="l" class="role-line language">{{ l }}</p>
    </section>

    <section id="contato" class="sec">
      <h2>Contato</h2>
      <div class="actions">
        <a class="btn solid" :href="`mailto:${profile.email}`"><Icone name="mail" />{{ profile.email }}</a>
        <a class="btn" v-bind="cvLink"><Icone name="download" />Baixar currículo</a>
        <a class="textlink" :href="profile.github" target="_blank" rel="noopener"><Icone name="github" />GitHub</a>
        <a class="textlink" :href="profile.linkedin" target="_blank" rel="noopener"><Icone name="linkedin" />LinkedIn</a>
      </div>
    </section>
  </main>
</template>
