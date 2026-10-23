"""
CarboxMol Bioinformatics Club - Təlim Dərsi #1
Mövzu: Biopython ilə Təməl DNT Analizi və Translyasiya
Tərtib etdi: CarboxMol Bioinformatika Klubu Texniki Heyəti
"""

try:
    from Bio.Seq import Seq
    from Bio.SeqUtils import gc_fraction
except ImportError:
    print("Qeyd: 'biopython' kitabxanası quraşdırılmayıb. Quraşdırmaq üçün: pip install biopython")
    Seq = None

def analyze_dna_sequence(dna_string: str):
    """
    DNT ardıcıllığını təhlil edir:
    1. Komplementar və Əks-komplementar (Reverse complement) zəncir
    2. GC faizi
    3. Transkripsiya (DNT -> mRNT)
    4. Translyasiya (mRNT -> Zülal / Amin turşusu ardıcıllığı)
    """
    print("=" * 60)
    print("WCU BİOİNFORMATİKA KLUBU - DNT ANALİZ SKRİPTİ")
    print("=" * 60)
    
    if Seq is None:
        # Sadə Python ilə hesablama
        dna = dna_string.upper()
        gc_count = dna.count('G') + dna.count('C')
        gc_percentage = (gc_count / len(dna)) * 100 if dna else 0
        print(f"Orijinal DNT: {dna}")
        print(f"Uzunluq: {len(dna)} nukleotid")
        print(f"GC Nisbəti: {gc_percentage:.2f}%")
        return

    # Biopython obyekti
    my_dna = Seq(dna_string.upper())
    print(f"Orijinal DNT Zənciri (5'->3'): {my_dna}")
    print(f"Uzunluq:                      {len(my_dna)} nukleotid")
    
    # GC faizi
    gc_val = gc_fraction(my_dna) * 100
    print(f"GC Faiz göstəricisi:          {gc_val:.2f}%")
    
    # Komplementar və Əks Komplementar
    print(f"Komplementar Zəncir:          {my_dna.complement()}")
    print(f"Əks-Komplementar (Reverse):    {my_dna.reverse_complement()}")
    
    # Transkripsiya (DNT -> RNT)
    my_mrna = my_dna.transcribe()
    print(f"Transkripsiya (mRNT):         {my_mrna}")
    
    # Translyasiya (mRNT -> Zülal)
    # Stop kordonu görünənə qədər translyasiya etmək olar
    my_protein = my_dna.translate()
    print(f"Translyasiya (Zülal/Peptid):  {my_protein}")
    print("=" * 60)

if __name__ == "__main__":
    # Nümunə: İnsan İnsulin geninin kiçik bir başlanğıc fraqmenti
    sample_dna = "ATGGCCCTGTGGATGCGCCTCCTGCCCCTGCTGGCGCTGCTGGCCCTCTGGGGACCTGACCCAGCCGCAGCC"
    analyze_dna_sequence(sample_dna)
