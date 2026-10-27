# 📜 CarboxMol Bioinformatics Club — Wiki Fəaliyyət Jurnalı (Log)

> Bu sənəd viki üzərində icra olunan bütün əməliyyatların (ingest, query/synthesis, lint) append-only xronoloji jurnalıdır. Format unix alətləri ilə asan axtarış (`grep "^## \[" log.md`) üçün standartlaşdırılmışdır.

---

## [2026-10-27] init | CarboxMol Bioinformatics Club Wiki İnfrastrukturu Quruldu
- **Əməliyyat:** Wiki bazasının və üç qatlı arxitekturanın (`raw/`, `wiki/`, `AGENTS.md`) təsis edilməsi.
- **Yaradılan Sənədlər:**
  - `wiki/AGENTS.md` (Əməliyyat sxemi və qaydalar)
  - `wiki/index.md` (Məzmun kataloqu)
  - `wiki/log.md` (Fəaliyyət jurnalı)
- **Toxunulmaz Mənbələr:** `raw/garib_murshudov_seminar_oct2026.md`, `raw/club_bylaws_and_constitution.md`, `raw/club_curriculum_and_annual_plan.md`.

## [2026-10-27] ingest | Prof. Qərib Mürşüdovun Qərbi Kaspi Universiteti Seminarı
- **Mənbə:** `raw/garib_murshudov_seminar_oct2026.md`
- **Xülasə:** `wiki/summaries/garib_murshudov_seminar_oct2026.md`
- **Toxunulan Varlıqlar:** `wiki/entities/garib_murshudov.md`, `wiki/entities/mrc_lmb_cambridge.md`, `wiki/entities/western_caspian_university.md`.
- **Toxunulan Konseptlər:** `wiki/concepts/bayesian_statistics_in_structural_biology.md`, `wiki/concepts/macromolecular_crystallography.md`.

## [2026-10-27] synthesis | Bayes Refinement Prinsiplərinin CarboxMol Katalitik Dyad Modelləşdirməsinə Tətbiqi
- **Nəticə:** `wiki/synthesis/crystallographic_bayesian_refinement_in_carboxmol.md`
- **Əhatə:** Kembric MRC LMB Bayes statistikası ilə CarboxMol karboksil dyad protonlaşma analizi arasındakı elmi əlaqə quruldu.

## [2026-10-27] ingest | PDB Modelləri və Kristalloqrafik Koordinatların Dərin Təhlili
- **Mənbələr:** `raw/club_curriculum_and_annual_plan.md`, PDB verilənlər bazası (1BNA, 4I8V, 4GV1)
- **Toxunulan Varlıqlar:**
  - `wiki/entities/pdb_1bna_bdna.md` (Drew-Dickerson B-DNT dodekameri, Watson-Crick hidrogen rabitələri, şırımlar)
  - `wiki/entities/pdb_4i8v_cyp1a1.md` (CYP1A1 monooksigenaza, HEM Fe kofaktoru, ksenobiotik aktivasiyası, BHF inhibitoru)
  - `wiki/entities/pdb_4gv1_akt1.md` (İnsan AKT1 Kinazı, PI3K/AKT/mTOR xərçəng siqnalı, 0XZ allosterik inhibitoru)
  - `wiki/entities/refmac5.md` (REFMAC5 Maximum Likelihood kristalloqrafik refinement mühərriki)

## [2026-10-27] ingest | Genomika, Transkriptomika və Platforma Alətləri
- **Toxunulan Varlıqlar və Alətlər:**
  - `wiki/entities/biopython.md` (Biopython ekosistemi, SeqIO, alignment)
  - `wiki/entities/deseq2_bioconductor.md` (R Bioconductor DESeq2, Mənfi Binomial model)
  - `wiki/entities/biomeet_platform.md` (WebRTC və Canvas əsaslı canlı seminar və video-yazı modulu)
  - `wiki/entities/seqanalyzer_tool.md` (Brauzerdaxili sekvens analizi, transkripsiya və ORF tapıcısı)

## [2026-10-27] expand | Dərin Elmi Konseptlər və Proqramlaşdırma Mühəndisliyi
- **Toxunulan Konseptlər və Arxitektura:**
  - `wiki/concepts/electron_density_maps.md` ($2F_o-F_c$ və $F_o-F_c$ fərq xəritələri, R-factor, R-free, sigma konturlama)
  - `wiki/concepts/rna_seq_differential_expression.md` (FASTQ-dan Volcano plot-a qədər tam RNA-seq boru kəməri)
  - `wiki/concepts/pwa_offline_architecture.md` (Service Worker, oflayn keşləmə və sinxronizasiya növbəsi)
  - `wiki/concepts/club_security_and_auth_architecture.md` (Anti-bot honeypot, rate limiting, dual FormSubmit bildirişi)
  - `wiki/architecture/system_architecture.md` (Platformanın tam sistem diaqramı, SPA və WebGL mühəndisliyi)
  - `wiki/curriculum/annual_syllabus_breakdown.md` (4 semestr, 12 modul üzrə 1 illik dərin tədris sillabusu)

## [2026-10-27] synthesis | CYP1A1 və AKT1 Aktiv Mərkəzlərinin Müqayisəli Biokimyəvi Təhlili
- **Nəticə:** `wiki/synthesis/comparative_analysis_cyp1a1_akt1_active_sites.md`
- **Mövzu:** Monooksigenaza HEM dəmir aktiv mərkəzi ilə allosterik kinaz cibi arasındakı dərman dizaynı fərqləri.

## [2026-10-27] lint | Bütövlük və Çarpaz Keçid Sağlamlıq Yoxlanışı (Health-Check)
- **Status:** Orphan səhifə: 0. Dead wikilink: 0. Bütün səhifələr `wiki/index.md` daxilində tam indeksləndi.
