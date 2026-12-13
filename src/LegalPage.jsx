import { useEffect } from 'react'
import { site } from './data/index.js'

export default function LegalPage({ hash, backHref }) {
  const { brand, legal } = site
  const title = legal.links.find((link) => link.href === hash).label

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [hash])

  return (
    <main className="legal-page">
      <div className="legal-page-inner">
        <a className="legal-back" href={backHref}>← Retour au site</a>
        <h1>{title}</h1>
        {hash === '#mentions-legales' && (
          <>
            <section>
              <h2>Éditeur du site</h2>
              <p>{legal.companyName} — société à responsabilité limitée.<br />
                Capital social : {legal.capital}.<br />
                Siège social : {legal.address}.<br />
                RCS : {legal.registrationCity}.<br />
                SIREN : {legal.siren} — SIRET du siège : {legal.siret}.<br />
                Numéro de TVA : {legal.vat}.<br />
                Dirigeant : {legal.director}.<br />
                Directeur de la publication : {legal.publicationDirector}.<br />
                Téléphone : <a href={brand.phoneLink}>{brand.phone}</a>.<br />
                E-mail : <a href={`mailto:${legal.email}`}>{legal.email}</a>.</p>
            </section>
            <section>
              <h2>Hébergement</h2>
              <p>Hébergement prévu chez OVH SAS, 2 rue Kellermann, 59100 Roubaix, France. Téléphone : 1007. La mise en ligne chez cet hébergeur reste à vérifier avant publication.</p>
            </section>
          </>
        )}

        {hash === '#cgu' && (
          <>
            <section>
              <h2>Objet du site</h2>
              <p>Le site présente Camion Bellagio, sa carte et ses emplacements. Les commandes sont prises par téléphone ; aucun paiement n’est effectué sur le site.</p>
            </section>
            <section>
              <h2>Compte utilisateur</h2>
              <p>Le site propose un compte avec une adresse e-mail et un mot de passe, ou une connexion via Google ou Apple lorsque ces services sont activés. L’utilisateur veille à protéger ses identifiants.</p>
              <p>Des fonctions de commande en ligne ou de participation à des jeux pourront être envisagées ultérieurement ; elles ne sont pas disponibles actuellement. Pour demander la suppression de son compte, l’utilisateur peut écrire à <a href={`mailto:${legal.email}`}>{legal.email}</a>.</p>
            </section>
            <section>
              <h2>Contenus et données personnelles</h2>
              <p>Les contenus du site peuvent être protégés par des droits de propriété intellectuelle. Les informations relatives aux données personnelles sont présentées dans la <a href="#confidentialite">politique de confidentialité</a>.</p>
            </section>
          </>
        )}

        {hash === '#cgv' && (
          <>
            <section>
              <h2>Commandes et prix</h2>
              <p>Les commandes sont prises par téléphone au <a href={brand.phoneLink}>{brand.phone}</a>. Les prix affichés sur la carte sont en euros, toutes taxes comprises. Les disponibilités sont à confirmer lors de la commande.</p>
            </section>
            <section>
              <h2>Paiement et retrait</h2>
              <p>Le paiement s’effectue au retrait des pizzas, en espèces, par carte bancaire ou avec une carte titres-restaurant, dans les conditions applicables à ces dernières. Le délai de préparation dépend de l’affluence et est à confirmer lors de la commande.</p>
            </section>
            <section>
              <h2>Annulation et rétractation</h2>
              <p>La commande peut être annulée avant sa préparation en contactant le camion au <a href={brand.phoneLink}>{brand.phone}</a>. En cas de non-retrait, le numéro communiqué peut être bloqué pour les commandes ultérieures.</p>
              <p>Les informations relatives au droit de rétractation et à ses éventuelles exceptions restent à préciser.</p>
            </section>
            <section>
              <h2>Réclamations et médiation</h2>
              <p>Pour toute réclamation, contactez le camion au <a href={brand.phoneLink}>{brand.phone}</a> ou par écrit à <a href={`mailto:${legal.email}`}>{legal.email}</a>. Le médiateur de la consommation reste à choisir ; ses coordonnées devront être ajoutées avant publication.</p>
            </section>
            <section>
              <h2>Allergènes</h2>
              <p>La fiche des allergènes peut être consultée dans le camion. Pour connaître les informations applicables à votre commande, demandez-la avant de commander.</p>
            </section>
          </>
        )}

        {hash === '#confidentialite' && (
          <>
            <section>
              <h2>Responsable et contact</h2>
              <p>Pour toute demande concernant vos données personnelles ou la suppression de votre compte, écrivez à <a href={`mailto:${legal.email}`}>{legal.email}</a>. Vous pouvez également joindre Camion Bellagio au <a href={brand.phoneLink}>{brand.phone}</a>. L’identité du responsable du traitement reste à confirmer.</p>
            </section>
            <section>
              <h2>Données et utilisation</h2>
              <p>La création d’un compte utilise notamment une adresse e-mail et un mot de passe pour permettre l’authentification. En cas de connexion via Google ou Apple, des informations de profil peuvent être transmises par le fournisseur choisi. Le service d’authentification utilise Supabase lorsqu’il est configuré.</p>
              <p>Le formulaire de contact transmet via EmailJS le prénom, le nom, l’adresse e-mail, le sujet, le message et, si fourni, le numéro de téléphone, afin de répondre à la demande.</p>
              <p>Lors d’une commande par téléphone, un numéro peut être relevé pour contacter le client. En cas de non-retrait, ce numéro peut être utilisé pour bloquer de futures commandes. Les modalités et la durée de conservation liées à ce blocage restent à définir et à vérifier.</p>
              <p>Camion Bellagio n’utilise pas les données personnelles à des fins de prospection commerciale.</p>
              <p>La durée de conservation indiquée pour les données du compte correspond à la période pendant laquelle le compte est actif. Les délais après fermeture du compte, les éventuelles obligations légales de conservation et les modalités effectives de suppression restent à définir et à vérifier.</p>
              <p>Les finalités détaillées, bases légales, destinataires, autres durées de conservation et éventuels transferts hors de l’Espace économique européen restent à vérifier et à préciser.</p>
            </section>
            <section>
              <h2>Stockage local et services tiers</h2>
              <p>La connexion peut utiliser le stockage local du navigateur pour maintenir la session. Le site charge également des images externes et propose des liens vers Google Maps. Les traceurs et services tiers utilisés doivent être recensés et leurs conditions d’utilisation précisées avant publication.</p>
            </section>
            <section>
              <h2>Vos droits</h2>
              <p>Selon les conditions prévues par la réglementation, vous disposez notamment de droits d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité, ainsi que du droit de retirer un consentement lorsqu’il constitue la base du traitement. Vous pouvez également introduire une réclamation auprès de la <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noreferrer">CNIL</a>.</p>
            </section>
          </>
        )}

        <nav className="legal-links" aria-label="Informations légales">
          {legal.links.map((link) => <a key={link.href} href={link.href} aria-current={link.href === hash ? 'page' : undefined}>{link.label}</a>)}
        </nav>
      </div>
    </main>
  )
}
