import React, { useMemo, useState } from 'react';
import { CORPORATIONS, Corporation } from '../data/corporations';
import {
  Autocomplete,
  Avatar,
  Box,
  Grid,
  IconButton,
  TextField,
  Typography,
  Chip,
  InputAdornment,
  AutocompleteRenderInputParams,
} from './core';
import { Trash2 } from 'lucide-react';
import { getPlayerNames } from '../utils/playerNames';
import { getExpansionColor } from './helpers/expansions';

export type PlayerData = {
  id: string;
  name: string;
  corporation: string;
  terraformingRating: number;
  awards: number;
  milestones: number;
  greeneries: number;
  cities: number;
  victoryPoints: number;
  total: number;
  rank: number;
};

export type PlayerFormProps = {
  player: PlayerData;
  onChange: (p: PlayerData) => void;
  onRemove: () => void;
  showRemove?: boolean;
  errors?: Record<string, string>;
  unavailableCorporations?: string[];
};

const PlayerForm: React.FC<PlayerFormProps> = ({
  player,
  onChange,
  onRemove,
  showRemove,
  errors,
  unavailableCorporations,
}: PlayerFormProps) => {
  // Local state for numeric inputs to allow empty field display while maintaining 0 internally
  const [localAwards, setLocalAwards] = useState(String(player.awards));
  const [localMilestones, setLocalMilestones] = useState(String(player.milestones));
  const [localGreeneries, setLocalGreeneries] = useState(String(player.greeneries));
  const [localCities, setLocalCities] = useState(String(player.cities));
  const [localVictoryPoints, setLocalVictoryPoints] = useState(String(player.victoryPoints));

  const update = (patch: Partial<PlayerData>) => {
    const next: PlayerData = { ...player, ...patch } as PlayerData;
    // compute total automatically from components
    next.total =
      (Number(next.terraformingRating) || 0) +
      (Number(next.awards) || 0) +
      (Number(next.milestones) || 0) +
      (Number(next.greeneries) || 0) +
      (Number(next.cities) || 0) +
      (Number(next.victoryPoints) || 0);
    onChange(next);
  };

  const [corpQuery, setCorpQuery] = useState(player.corporation);
  const filtered = useMemo(() => {
    const q = corpQuery.trim().toLowerCase();
    if (!q) return CORPORATIONS;
    // boost matches: name/key exact contains first, then expansion matches, then rest
    const matches: Corporation[] = [];
    const expansionMatches: Corporation[] = [];
    const others: Corporation[] = [];
    for (const c of CORPORATIONS) {
      const name = c.name.toLowerCase();
      const key = c.key.toLowerCase();
      const exp = (c.expansion || '').toLowerCase();
      if (name.includes(q) || key.includes(q)) matches.push(c);
      else if (exp.includes(q)) expansionMatches.push(c);
      else others.push(c);
    }
    return [...matches, ...expansionMatches, ...others];
  }, [corpQuery]);

  const selectedCorp = CORPORATIONS.find(
    (c) => c.name === player.corporation || c.key === player.corporation
  );

  const knownPlayers = useMemo(() => {
    return getPlayerNames();
  }, []);

  return (
    <Box
      sx={{ p: 2, border: '1px solid rgba(0,0,0,0.06)', borderRadius: 1 }}
      data-testid={`player-form-${player.id}`}
    >
      <Grid container spacing={1} alignItems="center" sx={{ width: '100%' }}>
        <Grid item xs={10}>
          <Typography variant="subtitle1">{player.name || 'New player'}</Typography>
        </Grid>
        <Grid item xs={2} sx={{ textAlign: 'right' }}>
          {showRemove && (
            <IconButton size="small" color="error" onClick={onRemove} aria-label="delete">
              <Trash2 size={18} />
            </IconButton>
          )}
        </Grid>

        <Grid item xs={12} sm={6} md={6}>
          <Autocomplete<string>
            options={knownPlayers}
            fullWidth
            value={player.name}
            size="small"
            onChange={(_e: React.SyntheticEvent, value: string | string[] | null) =>
              update({ name: typeof value === 'string' ? value : (value?.[0] ?? '') })
            }
            renderInput={(params: AutocompleteRenderInputParams): React.ReactNode => (
              <TextField
                {...params}
                label="Name"
                error={Boolean(errors?.name)}
                helperText={errors?.name}
                value={player.name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  update({ name: e.target.value })
                }
              />
            )}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={6}>
          <Autocomplete<Corporation>
            options={filtered}
            fullWidth
            value={selectedCorp || null}
            getOptionLabel={(opt: Corporation) => opt.name}
            getOptionValue={(opt: Corporation) => opt.key}
            inputValue={corpQuery}
            getOptionDisabled={(opt: Corporation) =>
              Boolean(
                unavailableCorporations &&
                  opt &&
                  unavailableCorporations.includes(opt.name) &&
                  opt.name !== player.corporation
              )
            }
            onChange={(
              _e: React.SyntheticEvent,
              value: Corporation | Corporation[] | string | null
            ) => {
              if (value && typeof value !== 'string' && !Array.isArray(value)) {
                setCorpQuery(value.name);
                update({ corporation: value.name });
              }
            }}
            onInputChange={(_e: React.SyntheticEvent, value: string) => {
              setCorpQuery(value);
              update({ corporation: value });
            }}
            renderOption={(props: React.HTMLAttributes<HTMLElement>, option: Corporation) => {
              const isDisabled = Boolean(
                unavailableCorporations &&
                  option &&
                  unavailableCorporations.includes(option.name) &&
                  option.name !== player.corporation
              );
              const chipBg = getExpansionColor(option);
              return (
                <Box
                  component="div"
                  className={props.className}
                  sx={{ display: 'flex', gap: 1, alignItems: 'center' }}
                >
                  <Avatar sx={{ backgroundColor: option.color, width: 28, height: 28 }}>
                    {option.key.slice(0, 2).toUpperCase()}
                  </Avatar>
                  <span>{option.name}</span>
                  {option.expansion && (
                    <Chip
                      label={option.expansion}
                      size="small"
                      sx={{
                        marginLeft: 'auto',
                        textTransform: 'capitalize',
                        backgroundColor: chipBg,
                        color: '#fff',
                        opacity: isDisabled ? 0.45 : 1,
                      }}
                    />
                  )}
                </Box>
              );
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Corporation"
                placeholder="Search corporation"
                size="small"
                value={corpQuery}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setCorpQuery(e.target.value);
                  update({ corporation: e.target.value });
                }}
                error={Boolean(errors?.corporation)}
                helperText={errors?.corporation}
                InputProps={{
                  ...params.InputProps,
                  startAdornment: selectedCorp ? (
                    <InputAdornment position="start">
                      <Avatar
                        sx={{
                          backgroundColor: selectedCorp.color,
                          width: 20,
                          height: 20,
                          fontSize: 11,
                        }}
                      >
                        {selectedCorp.key.slice(0, 2).toUpperCase()}
                      </Avatar>
                    </InputAdornment>
                  ) : (
                    params.InputProps?.startAdornment
                  ),
                }}
              />
            )}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <TextField
            label="Terraforming Rating"
            type="number"
            inputProps={{ min: 0 }}
            value={player.terraformingRating}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              update({ terraformingRating: e.target.value === '' ? 0 : Number(e.target.value) })
            }
            fullWidth
            size="small"
            error={Boolean(errors?.terraformingRating)}
            helperText={errors?.terraformingRating}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <TextField
            label="Awards"
            type="number"
            inputProps={{ min: 0, max: 15 }}
            value={localAwards}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLocalAwards(e.target.value)}
            onBlur={() => update({ awards: localAwards === '' ? 0 : Number(localAwards) })}
            fullWidth
            size="small"
            error={Boolean(errors?.awards)}
            helperText={errors?.awards}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <TextField
            label="Milestones"
            type="number"
            inputProps={{ min: 0, max: 15, step: 5 }}
            value={localMilestones}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setLocalMilestones(e.target.value)
            }
            onBlur={() =>
              update({ milestones: localMilestones === '' ? 0 : Number(localMilestones) })
            }
            fullWidth
            size="small"
            error={Boolean(errors?.milestones)}
            helperText={errors?.milestones}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <TextField
            label="Greeneries"
            type="number"
            inputProps={{ min: 0 }}
            value={localGreeneries}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setLocalGreeneries(e.target.value)
            }
            onBlur={() =>
              update({ greeneries: localGreeneries === '' ? 0 : Number(localGreeneries) })
            }
            fullWidth
            size="small"
            error={Boolean(errors?.greeneries)}
            helperText={errors?.greeneries}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <TextField
            label="Cities"
            type="number"
            inputProps={{ min: 0 }}
            value={localCities}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLocalCities(e.target.value)}
            onBlur={() => update({ cities: localCities === '' ? 0 : Number(localCities) })}
            fullWidth
            size="small"
            error={Boolean(errors?.cities)}
            helperText={errors?.cities}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <TextField
            label="Victory Points"
            type="number"
            inputProps={{ min: 0 }}
            value={localVictoryPoints}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setLocalVictoryPoints(e.target.value)
            }
            onBlur={() =>
              update({ victoryPoints: localVictoryPoints === '' ? 0 : Number(localVictoryPoints) })
            }
            fullWidth
            size="small"
            error={Boolean(errors?.victoryPoints)}
            helperText={errors?.victoryPoints}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={6}>
          <TextField
            label="Total"
            type="number"
            value={player.total}
            fullWidth
            size="small"
            InputProps={{ readOnly: true }}
            error={Boolean(errors?.total)}
            helperText={errors?.total}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={6}>
          <TextField
            label="Rank"
            type="number"
            inputProps={{ min: 1 }}
            value={player.rank}
            fullWidth
            size="small"
            InputProps={{ readOnly: true }}
            error={Boolean(errors?.rank)}
            helperText={errors?.rank}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default PlayerForm;
