import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  BeforeInsert,
  BeforeUpdate,
} from 'typeorm';
import { RutaAcademica } from './ruta-academica.entity';

@Entity('lineas_academicas')
export class LineaAcademica {
  @PrimaryGeneratedColumn({ name: 'id_linea_academica' })
  id_linea_academica!: number;

  @Column({ length: 100 })
  nombre!: string;

  @Column({ length: 255, nullable: true })
  slug!: string;

  @Column({ type: 'text', nullable: true })
  descripcion!: string;

  @Column({ length: 255, nullable: true })
  imagen!: string;

  @Column({ length: 20, default: 'Activo' })
  estado!: string;

  @Column({ type: 'timestamp', nullable: true })
  fecha_creacion!: Date;

  @Column({ type: 'timestamp', nullable: true })
  fecha_actualizacion!: Date;

  @OneToMany(() => RutaAcademica, (ruta) => ruta.lineaAcademica)
  rutas_academicas!: RutaAcademica[];

  @BeforeInsert()
  @BeforeUpdate()
  generateSlug() {
    if (this.nombre && (!this.slug || this.slug.trim() === '')) {
      this.slug = this.nombre
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9 -]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-+|-+$/g, '');
    }
  }
}
