import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateSparepartDto } from './dto/create-sparepart.dto';
import { UpdateSparepartDto } from './dto/update-sparepart.dto';
import { Sparepart } from './entities/sparepart.entity';

@Injectable()
export class SparepartsService {
  // Penyimpanan sementara di memori (hilang saat server di-restart)
  private spareparts: Sparepart[] = [
    {
      id: 1,
      nama: 'Kampas Rem Depan',
      merek: 'Aspira',
      kategori: 'Rem',
      kendaraan: 'Honda Beat, Scoopy',
      harga: 48000,
      toko: 'Bengkel Maju Jaya',
      tersedia: true,
      dibuatPada: new Date().toISOString(),
    },
    {
      id: 2,
      nama: 'Busi Standar',
      merek: 'NGK',
      kategori: 'Kelistrikan',
      kendaraan: 'Honda Beat, Vario 110',
      harga: 22000,
      toko: 'Toko Sparepart Sinar Motor',
      tersedia: true,
      dibuatPada: new Date().toISOString(),
    },
    {
      id: 3,
      nama: 'Oli Mesin Matic 0,8 Liter',
      merek: 'Federal',
      kategori: 'Oli & Cairan',
      kendaraan: 'Motor matic 110-150 cc',
      harga: 52000,
      toko: 'Agen Oli Pak Rahmat',
      tersedia: true,
      dibuatPada: new Date().toISOString(),
    },
    {
      id: 4,
      nama: 'Filter Udara',
      merek: 'Honda Genuine Parts',
      kategori: 'Filter',
      kendaraan: 'Toyota Avanza 1.3',
      harga: 85000,
      toko: 'Auto Part Center',
      tersedia: false,
      dibuatPada: new Date().toISOString(),
    },
    {
      id: 5,
      nama: 'Aki Kering GTZ5S',
      merek: 'GS Astra',
      kategori: 'Kelistrikan',
      kendaraan: 'Honda Beat, Vario, Scoopy',
      harga: 235000,
      toko: 'Toko Aki Berkah',
      tersedia: true,
      dibuatPada: new Date().toISOString(),
    },
  ];

  private idBerikutnya = 6;

  create(dto: CreateSparepartDto): Sparepart {
    this.pastikanTidakDuplikat(dto.nama, dto.merek, dto.toko);

    const sparepartBaru: Sparepart = {
      id: this.idBerikutnya++,
      ...dto,
      tersedia: dto.tersedia ?? true,
      dibuatPada: new Date().toISOString(),
    };
    this.spareparts.push(sparepartBaru);
    return sparepartBaru;
  }

  findAll(): Sparepart[] {
    return this.spareparts;
  }

  findOne(id: number): Sparepart {
    const sparepart = this.spareparts.find((s) => s.id === id);
    if (!sparepart) {
      throw new NotFoundException(`Sparepart dengan id ${id} tidak ditemukan`);
    }
    return sparepart;
  }

  update(id: number, dto: UpdateSparepartDto): Sparepart {
    const sparepart = this.findOne(id);

    // Cek duplikat memakai nilai gabungan (data lama + perubahan)
    this.pastikanTidakDuplikat(
      dto.nama ?? sparepart.nama,
      dto.merek ?? sparepart.merek,
      dto.toko ?? sparepart.toko,
      id,
    );

    Object.assign(sparepart, dto);
    return sparepart;
  }

  remove(id: number): Sparepart {
    const sparepart = this.findOne(id);
    this.spareparts = this.spareparts.filter((s) => s.id !== id);
    return sparepart;
  }

  // Sparepart dianggap duplikat jika nama, merek, dan toko sama
  private pastikanTidakDuplikat(
    nama: string,
    merek: string,
    toko: string,
    idDiabaikan?: number,
  ) {
    const kunci = (t: string) => t.trim().toLowerCase();
    const duplikat = this.spareparts.some(
      (s) =>
        s.id !== idDiabaikan &&
        kunci(s.nama) === kunci(nama) &&
        kunci(s.merek) === kunci(merek) &&
        kunci(s.toko) === kunci(toko),
    );
    if (duplikat) {
      throw new ConflictException(
        `Sparepart "${nama}" merek ${merek} di toko ${toko} sudah ada`,
      );
    }
  }
}
