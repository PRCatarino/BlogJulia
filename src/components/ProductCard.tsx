import { motion } from "framer-motion";
import { Battery, Zap, ExternalLink, Star } from "lucide-react";

interface ProductCardProps {
  image: string;
  title: string;
  capacity: string;
  features: string[];
  link: string;
  badge?: string;
  featured?: boolean;
  index: number;
}

const ProductCard = ({ image, title, capacity, features, link, badge, featured, index }: ProductCardProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -12, transition: { duration: 0.3 } }}
      className={`group relative rounded-2xl overflow-hidden glass-card glass-card-hover transition-all duration-500 ${featured ? 'featured-ring lg:row-span-2' : ''}`}
    >
      {badge && (
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.1 + 0.3 }}
          className={`absolute top-4 left-4 z-20 rounded-full px-3 py-1.5 text-[10px] font-bold tracking-widest uppercase flex items-center gap-1.5 ${
            featured 
              ? 'bg-accent text-accent-foreground shadow-[0_0_20px_hsl(45_100%_60%/0.3)]' 
              : 'bg-primary/90 text-primary-foreground'
          }`}
        >
          {featured && <Star className="h-3 w-3" />}
          {badge}
        </motion.span>
      )}

      {/* Image container */}
      <div className={`relative overflow-hidden bg-secondary/20 flex items-center justify-center ${featured ? 'aspect-[4/3] p-8' : 'aspect-square p-6'}`}>
        <motion.img
          src={image}
          alt={title}
          loading="lazy"
          className={`relative z-10 object-contain max-h-full max-w-full drop-shadow-xl ${featured ? 'w-72' : 'w-48'}`}
          whileHover={{ scale: 1.1, rotate: 2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
        {/* Ambient glow under product */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-1/3 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors duration-500" />
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 + 0.2 }}
          className="flex items-center gap-2 text-primary font-mono text-sm font-semibold"
        >
          <Battery className="h-4 w-4" />
          <span>{capacity}</span>
        </motion.div>

        <h3 className={`font-bold text-foreground leading-tight line-clamp-2 ${featured ? 'text-xl' : 'text-base'}`}>
          {title}
        </h3>

        <ul className="space-y-2.5">
          {features.map((feature, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 + 0.4 + i * 0.08 }}
              className="flex items-center gap-2.5 text-sm text-muted-foreground"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
              {feature}
            </motion.li>
          ))}
        </ul>

        <motion.a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={`mt-4 flex items-center justify-center gap-2 w-full rounded-xl px-6 py-3.5 text-sm font-bold transition-all duration-300 ${
            featured
              ? 'bg-accent text-accent-foreground shadow-[0_0_30px_hsl(45_100%_60%/0.3)] hover:shadow-[0_0_50px_hsl(45_100%_60%/0.4)]'
              : 'bg-primary text-primary-foreground shadow-[0_0_20px_hsl(173_80%_50%/0.2)] hover:shadow-[0_0_40px_hsl(173_80%_50%/0.4)]'
          }`}
        >
          <ExternalLink className="h-4 w-4" />
          Comprar Agora
        </motion.a>
      </div>
    </motion.article>
  );
};

export default ProductCard;
